import { useState, useEffect } from 'react';
import { PasswordLogin } from './components/PasswordLogin';
import { PortfolioGrid } from './components/PortfolioGrid';
import { ProjectDetail, Project } from './components/ProjectDetail';
import { projects } from './data/projects';

const CORRECT_PASSWORD = 'demo123'; // 本番環境では環境変数やバックエンドで管理してください

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // セッションストレージから認証状態を復元
  useEffect(() => {
    const authStatus = sessionStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (password: string) => {
    if (password === CORRECT_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('isAuthenticated', 'true');
    } else {
      alert('パスワードが正しくありません');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setSelectedProject(null);
    sessionStorage.removeItem('isAuthenticated');
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    window.scrollTo(0, 0);
  };

  const handleBackToGrid = () => {
    setSelectedProject(null);
    window.scrollTo(0, 0);
  };

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    
    const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
    let newIndex: number;
    
    if (direction === 'prev') {
      newIndex = currentIndex - 1;
    } else {
      newIndex = currentIndex + 1;
    }
    
    if (newIndex >= 0 && newIndex < projects.length) {
      setSelectedProject(projects[newIndex]);
      window.scrollTo(0, 0);
    }
  };

  const getCurrentProjectIndex = () => {
    if (!selectedProject) return -1;
    return projects.findIndex(p => p.id === selectedProject.id);
  };

  if (!isAuthenticated) {
    return <PasswordLogin onLogin={handleLogin} />;
  }

  if (selectedProject) {
    const currentIndex = getCurrentProjectIndex();
    return (
      <ProjectDetail 
        project={selectedProject} 
        onBack={handleBackToGrid}
        onNavigate={handleNavigate}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex < projects.length - 1}
      />
    );
  }

  return <PortfolioGrid onLogout={handleLogout} onProjectClick={handleProjectClick} />;
}