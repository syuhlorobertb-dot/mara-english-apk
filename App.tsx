import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { WorkspaceUtilityBar } from './components/WorkspaceUtilityBar';
import { HomeView } from './components/HomeView';
import { TranslatorView } from './components/TranslatorView';
import { DictionaryView } from './components/DictionaryView';
import { LiteraryView } from './components/LiteraryView';
import { HlabieView } from './components/HlabieView';
import { GrammarView } from './components/GrammarView';
import { WordEditorView } from './components/WordEditorView';
import { SavedDrawer } from './components/SavedDrawer';

const AppShell: React.FC = () => {
  const { activeSection, setActiveSection } = useApp();

  return (
    <div className="min-h-screen flex flex-col app-canvas text-[#071522] dark:text-[#F8FAFC] pb-20 md:pb-0 overflow-x-hidden">
      <Header />
      <WorkspaceUtilityBar />

      <main className="flex-1 min-w-0">
        {activeSection === 'home' && <HomeView />}
        {activeSection === 'translator' && <TranslatorView />}
        {activeSection === 'dictionary' && <DictionaryView />}
        {activeSection === 'literary' && <LiteraryView />}
        {activeSection === 'hlabie' && <HlabieView />}
        {activeSection === 'grammar' && <GrammarView />}
        {activeSection === 'editor' && <WordEditorView />}
      </main>

      <footer className="border-t border-slate-200 dark:border-[#193450] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600 dark:text-[#8BA3B8]">
          <p>
            English - Mara Translator · Mara &amp; English Only · Source Dataset 30 November 2026
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveSection('home')}
              className="hover:text-[#071522] dark:hover:text-[#2DD4BF] min-h-[32px]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('hlabie')}
              className="hover:text-[#071522] dark:hover:text-[#2DD4BF] min-h-[32px]"
            >
              Mara Hlabie
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('editor')}
              className="hover:text-[#071522] dark:hover:text-[#2DD4BF] min-h-[32px]"
            >
              Word Editor
            </button>
          </div>
        </div>
      </footer>

      <SavedDrawer />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
