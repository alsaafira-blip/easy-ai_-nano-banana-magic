import React, { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import EditorPage from './components/EditorPage';
import { Tool, SavedProject, User } from './types';
import Header from './components/Header';
import { TOOLS } from './constants';
import { LocaleProvider } from './i18n';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginModal from './components/LoginModal';
import { ThemeProvider } from './contexts/ThemeContext';

const SAVED_PROJECTS_KEY_PREFIX = 'easy-ai-saved-projects';

const AppContent: React.FC = () => {
  const { currentUser, login, isLoading } = useAuth();
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [activeProject, setActiveProject] = useState<SavedProject | null>(null);
  const [savedProjects, setSavedProjects] = useState<SavedProject[]>([]);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const getProjectsKey = (userId: string) => `${SAVED_PROJECTS_KEY_PREFIX}-${userId}`;

  const loadProjectsFromStorage = () => {
    if (!currentUser) {
      setSavedProjects([]);
      return;
    }
    try {
      const projectsJson = localStorage.getItem(getProjectsKey(currentUser.id));
      if (projectsJson) {
        setSavedProjects(JSON.parse(projectsJson));
      } else {
        setSavedProjects([]);
      }
    } catch (error) {
      console.error("Failed to load projects from storage:", error);
      if (currentUser) {
        localStorage.removeItem(getProjectsKey(currentUser.id));
      }
    }
  };

  useEffect(() => {
    loadProjectsFromStorage();
  }, [currentUser]);

  const handleSelectTool = (tool: Tool) => {
    if (!currentUser) {
      setIsLoginModalOpen(true);
      return;
    }
    setActiveProject(null);
    setSelectedTool(tool);
  };

  const handleGoHome = () => {
    setSelectedTool(null);
    setActiveProject(null);
    loadProjectsFromStorage();
  };

  const handleLoadProject = (project: SavedProject) => {
    const toolForProject = TOOLS.find(t => t.id === project.toolId);
    if (toolForProject) {
      setActiveProject(project);
      setSelectedTool(toolForProject);
    } else {
      console.error("Tool for saved project not found.");
    }
  };

  const handleDeleteProject = (projectId: number) => {
    if (!currentUser) return;
    const updatedProjects = savedProjects.filter(p => p.id !== projectId);
    setSavedProjects(updatedProjects);
    localStorage.setItem(getProjectsKey(currentUser.id), JSON.stringify(updatedProjects));
  };
  
  const handleLogin = () => {
    // Simulate a login with a mock user
    const mockUser: User = {
      id: '12345-demo',
      name: 'Demo User',
      email: 'demo@example.com',
    };
    login(mockUser);
    setIsLoginModalOpen(false);
  };

  if (isLoading) {
    // You can add a proper loading spinner for the whole app here
    return <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900"></div>;
  }

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
      <Header 
        onGoHome={handleGoHome} 
        showHomeButton={!!selectedTool} 
        onLoginClick={() => setIsLoginModalOpen(true)} 
      />
      <main className="container mx-auto px-4 py-8">
        {!selectedTool ? (
          <HomePage 
            onSelectTool={handleSelectTool} 
            savedProjects={savedProjects}
            onLoadProject={handleLoadProject}
            onDeleteProject={handleDeleteProject}
          />
        ) : (
          <EditorPage tool={selectedTool} project={activeProject} onSave={loadProjectsFromStorage}/>
        )}
      </main>
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLogin={handleLogin} />
    </div>
  );
}

const App: React.FC = () => {
  return (
    <LocaleProvider>
      <AuthProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </AuthProvider>
    </LocaleProvider>
  );
};

export default App;