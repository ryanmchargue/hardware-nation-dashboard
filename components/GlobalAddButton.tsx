'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, BookOpen, LayoutDashboard, Lightbulb, Package, MapPin, FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { JournalEntry, ContentItem, EquipmentRequest, IdeaCard, SpaceZone } from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';
import { useRouter } from 'next/navigation';

const addOptions = [
  {
    id: 'journal',
    title: 'New Journal Entry',
    description: 'Document your creative process and team thoughts',
    icon: BookOpen,
    color: 'text-[var(--color-accent-primary)]',
    bgColor: 'bg-[var(--color-accent-primary)]/10',
    route: '/journal',
  },
  {
    id: 'content',
    title: 'Add Content to Pipeline',
    description: 'Add new content item to your production pipeline',
    icon: LayoutDashboard,
    color: 'text-[#FF8C42]',
    bgColor: 'bg-[#FF8C42]/10',
    route: '/tracker',
  },
  {
    id: 'idea',
    title: 'New Content Idea',
    description: 'Capture a new content idea for the ideation board',
    icon: Lightbulb,
    color: 'text-green-400',
    bgColor: 'bg-green-500/10',
    route: '/ideas',
  },
  {
    id: 'equipment',
    title: 'Equipment Request',
    description: 'Request new equipment for your studio setup',
    icon: Package,
    color: 'text-[var(--color-accent-secondary)]',
    bgColor: 'bg-[var(--color-accent-secondary)]/10',
    route: '/equipment',
  },
  {
    id: 'script',
    title: 'New Content Script',
    description: 'Create a new script for your content production',
    icon: FileText,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    route: '/scripts',
  },
  {
    id: 'space',
    title: 'New Studio Zone',
    description: 'Plan a new zone for your studio setup',
    icon: MapPin,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    route: '/space',
  },
];

export function GlobalAddButton() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleOptionClick = (option: typeof addOptions[0]) => {
    setIsOpen(false);
    router.push(option.route);
  };

  return (
    <>
      {/* Floating Add Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[var(--color-accent-primary)] text-[var(--color-text-primary)] rounded-full shadow-lg hover:shadow-xl transition-all duration-[180ms] flex items-center justify-center group"
      >
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <Plus size={24} />
        </motion.div>
      </motion.button>

      {/* Modal */}
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add New Item"
      >
        <div className="space-y-4">
          <p className="text-[var(--color-text-secondary)] text-sm mb-6">
            Choose what you&apos;d like to add to your Hardware Nation workspace:
          </p>
          
          <div className="grid grid-cols-1 gap-3">
            {addOptions.map((option) => {
              const Icon = option.icon;
              
              return (
                <motion.button
                  key={option.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOptionClick(option)}
                  className="flex items-center gap-4 p-4 rounded-md border border-[var(--color-border)] hover:border-[var(--color-border-hover)] bg-[var(--color-surface)] hover:bg-[var(--color-surface)]/80 transition-all duration-[180ms] text-left group"
                >
                  <div className={`p-3 rounded-lg ${option.bgColor}`}>
                    <Icon className={`${option.color}`} size={24} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-[var(--color-text-primary)] font-semibold mb-1 group-hover:text-[var(--color-accent-primary)] transition-colors">
                      {option.title}
                    </h3>
                    <p className="text-[var(--color-text-secondary)] text-sm">
                      {option.description}
                    </p>
                  </div>
                  
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus className="text-[var(--color-accent-primary)]" size={20} />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </Modal>
    </>
  );
}
