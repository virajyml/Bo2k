/**
 * BO2K — Reactive State Store
 */

import { ARCHIVE_BOOKS, getBookById } from '../data/books.js';

class StateStore {
  constructor() {
    this.listeners = new Set();
    this.state = {
      currentView: 'home', // 'home' | 'explore' | 'book' | 'reader' | 'library' | 'profile' | 'terms' | 'privacy'
      activeBookId: ARCHIVE_BOOKS[0]?.id || null,
      activeChapterIndex: 0,
      selectedCategory: 'All',
      searchQuery: '',
      isSearchOpen: false,
      isHowItWorksOpen: false,
      readingFontSize: 'medium', // 'small' | 'medium' | 'large'
      readingFontFamily: 'serif', // 'serif' | 'sans'
      savedBookIds: this.loadSavedBookIds(),
      completedChapters: this.loadCompletedChapters(),
      profile: this.loadProfile()
    };

    this.applyPreferences();

    // Listen to browser popstate for back/forward navigation
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.view) {
        this.setState({
          currentView: e.state.view,
          activeBookId: e.state.bookId || this.state.activeBookId,
          activeChapterIndex: e.state.chapterIndex ?? this.state.activeChapterIndex
        }, false);
      }
    });
  }

  loadSavedBookIds() {
    try {
      const data = localStorage.getItem('bo2k_saved_books');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  persistSavedBookIds() {
    try {
      localStorage.setItem('bo2k_saved_books', JSON.stringify(this.state.savedBookIds));
    } catch (e) {
      // safe fallback
    }
  }

  loadCompletedChapters() {
    try {
      const data = localStorage.getItem('bo2k_completed_chapters');
      return data ? JSON.parse(data) : {};
    } catch (e) {
      return {};
    }
  }

  persistCompletedChapters() {
    try {
      localStorage.setItem('bo2k_completed_chapters', JSON.stringify(this.state.completedChapters));
    } catch (e) {
      // safe fallback
    }
  }

  loadProfile() {
    try {
      return {
        name: localStorage.getItem('bo2k_reader_name') || 'Curious Scholar',
        theme: localStorage.getItem('bo2k_theme') || 'paper',
        fontSize: localStorage.getItem('bo2k_font_size') || 'standard',
        readingGoal: parseInt(localStorage.getItem('bo2k_reading_goal') || '5', 10),
        readingMode: localStorage.getItem('bo2k_reading_mode') || 'deep'
      };
    } catch (e) {
      return {
        name: 'Curious Scholar',
        theme: 'paper',
        fontSize: 'standard',
        readingGoal: 5,
        readingMode: 'deep'
      };
    }
  }

  applyPreferences() {
    try {
      const theme = this.state?.profile?.theme || localStorage.getItem('bo2k_theme') || 'paper';
      if (theme === 'paper') {
        document.documentElement.removeAttribute('data-theme');
      } else {
        document.documentElement.setAttribute('data-theme', theme);
      }

      const fontSize = this.state?.profile?.fontSize || localStorage.getItem('bo2k_font_size') || 'standard';
      if (fontSize === 'compact') {
        document.documentElement.style.fontSize = '15px';
      } else if (fontSize === 'generous') {
        document.documentElement.style.fontSize = '17.5px';
      } else {
        document.documentElement.style.fontSize = '16px';
      }
    } catch (e) {}
  }

  getState() {
    return { ...this.state };
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  setState(partialState, pushHistory = true) {
    const prevState = { ...this.state };
    this.state = { ...this.state, ...partialState };

    if (pushHistory && partialState.currentView && partialState.currentView !== prevState.currentView) {
      // Build clean path-based URLs for SEO-important routes
      let url;
      const view = this.state.currentView;
      const bookId = this.state.activeBookId;
      if (view === 'home') {
        url = '/';
      } else if (view === 'explore') {
        url = '/explore';
      } else if (view === 'profile') {
        url = '/profile';
      } else if (view === 'library') {
        url = '/library';
      } else if (view === 'terms') {
        url = '/terms';
      } else if (view === 'privacy') {
        url = '/privacy';
      } else if ((view === 'reader' || view === 'book') && bookId) {
        url = `/book/${bookId}`;
      } else {
        // Library, profile, and other client-only views use hash URLs
        url = `#${view}${bookId ? '/' + bookId : ''}`;
      }
      window.history.pushState({
        view: this.state.currentView,
        bookId: this.state.activeBookId,
        chapterIndex: this.state.activeChapterIndex
      }, '', url);
    }

    this.notify();
  }

  // Action helpers
  navigateTo(view, bookId = null, chapterIndex = 0) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.setState({
      currentView: view,
      activeBookId: bookId || this.state.activeBookId,
      activeChapterIndex: chapterIndex,
      isSearchOpen: false,
      isHowItWorksOpen: false
    });
  }

  openBook(bookId) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.setState({
      currentView: 'book',
      activeBookId: bookId,
      activeChapterIndex: 0,
      isSearchOpen: false
    });
  }

  startReading(bookId, chapterIndex = 0) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    this.setState({
      currentView: 'reader',
      activeBookId: bookId,
      activeChapterIndex: chapterIndex,
      isSearchOpen: false
    });
  }

  setChapter(chapterIndex) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.setState({
      activeChapterIndex: chapterIndex
    });
  }

  setCategory(category) {
    this.setState({
      selectedCategory: category
    });
  }

  toggleBookmark(bookId) {
    const id = bookId || this.state.activeBookId;
    if (!id) return;
    const exists = this.state.savedBookIds.includes(id);
    const newSaved = exists
      ? this.state.savedBookIds.filter(item => item !== id)
      : [...this.state.savedBookIds, id];

    this.state.savedBookIds = newSaved;
    this.persistSavedBookIds();
    this.notify();
  }

  isBookSaved(bookId) {
    return this.state.savedBookIds.includes(bookId);
  }

  openSearch() {
    this.setState({ isSearchOpen: true });
  }

  closeSearch() {
    this.setState({ isSearchOpen: false, searchQuery: '' });
  }

  setSearchQuery(q) {
    this.setState({ searchQuery: q });
  }

  openHowItWorks() {
    this.setState({ isHowItWorksOpen: true });
  }

  closeHowItWorks() {
    this.setState({ isHowItWorksOpen: false });
  }

  toggleChapterCompleted(bookId, chapterNumber) {
    const key = `${bookId}_ch_${chapterNumber}`;
    const completed = { ...this.state.completedChapters };
    completed[key] = !completed[key];
    this.state.completedChapters = completed;
    this.persistCompletedChapters();
    this.notify();
  }

  isChapterCompleted(bookId, chapterNumber) {
    const key = `${bookId}_ch_${chapterNumber}`;
    return !!this.state.completedChapters[key];
  }

  setTheme(theme) {
    const profile = { ...(this.state.profile || {}), theme };
    this.state.profile = profile;
    try {
      localStorage.setItem('bo2k_theme', theme);
    } catch (e) {}
    this.applyPreferences();
    this.notify();
  }

  setFontSize(fontSize) {
    const profile = { ...(this.state.profile || {}), fontSize };
    this.state.profile = profile;
    try {
      localStorage.setItem('bo2k_font_size', fontSize);
    } catch (e) {}
    this.applyPreferences();
    this.notify();
  }

  setReaderName(name) {
    const cleanName = (name || '').trim() || 'Curious Scholar';
    const profile = { ...(this.state.profile || {}), name: cleanName };
    this.state.profile = profile;
    try {
      localStorage.setItem('bo2k_reader_name', cleanName);
    } catch (e) {}
    this.notify();
  }

  adjustReadingGoal(delta) {
    const current = this.state.profile?.readingGoal || 5;
    const newGoal = Math.max(1, Math.min(30, current + delta));
    const profile = { ...(this.state.profile || {}), readingGoal: newGoal };
    this.state.profile = profile;
    try {
      localStorage.setItem('bo2k_reading_goal', String(newGoal));
    } catch (e) {}
    this.notify();
  }

  clearSavedBooks() {
    this.state.savedBookIds = [];
    this.persistSavedBookIds();
    this.notify();
  }

  exportShelfData() {
    try {
      const saved = this.state.savedBookIds.map(id => getBookById(id)).filter(Boolean);
      const data = {
        exportedAt: new Date().toISOString(),
        reader: this.state.profile?.name || 'Curious Scholar',
        totalVolumes: saved.length,
        savedVolumes: saved.map(b => ({
          title: b.title,
          author: b.author,
          category: b.category,
          tagline: b.tagline,
          oneSentence: b.content?.oneSentence || b.summary?.oneSentence || ''
        }))
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bo2k-reading-shelf-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Export failed', e);
    }
  }
}

export const store = new StateStore();
