import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  image: string;
  images: string[];
  tags: string[];
  year: string;
  client?: string;
  role: string;
  url?: string;
}

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function ProjectDetail({ project, onBack, onNavigate, hasPrev, hasNext }: ProjectDetailProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Button onClick={onBack} variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              戻る
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Project Title and Info */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-3">
            <Badge variant="secondary">{project.category}</Badge>
            <h1>{project.title}</h1>
          </div>
          
          <p className="text-slate-600 text-lg leading-relaxed">
            {project.fullDescription}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 pt-4 text-sm">
            <div>
              <span className="text-slate-500">年度: </span>
              <span>{project.year}</span>
            </div>
            {project.client && (
              <div>
                <span className="text-slate-500">クライアント: </span>
                <span>{project.client}</span>
              </div>
            )}
            <div>
              <span className="text-slate-500">役割: </span>
              <span>{project.role}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Main Image */}
        <motion.div 
          className="relative w-full aspect-video bg-slate-100 rounded-lg overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Additional Images */}
        {project.images.length > 0 && (
          <div className="space-y-12">
            {project.images.map((img, index) => (
              <motion.div 
                key={index}
                className="space-y-3"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="relative w-full aspect-video bg-slate-100 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={img}
                    alt={`${project.title} - ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Optional caption */}
                <p className="text-sm text-slate-500 text-center">
                  {project.title} - Image {index + 2}
                </p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Navigation */}
        <motion.div 
          className="pt-12 border-t border-slate-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-between items-center">
            {hasPrev ? (
              <Button
                variant="ghost"
                onClick={() => onNavigate('prev')}
                className="group"
              >
                <ChevronLeft className="w-5 h-5 mr-1 group-hover:-translate-x-1 transition-transform" />
                Prev
              </Button>
            ) : (
              <div />
            )}
            
            {hasNext ? (
              <Button
                variant="ghost"
                onClick={() => onNavigate('next')}
                className="group"
              >
                Next
                <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            ) : (
              <div />
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}