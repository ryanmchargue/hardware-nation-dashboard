'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Plus, Calendar, Edit, Trash2, Lightbulb, MessageSquare, ListTodo } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { JournalEntry, TeamMemberNote } from '@/types';
import { STORAGE_KEYS } from '@/lib/storage';
import { format } from 'date-fns';

export default function JournalPage() {
  const [entries, setEntries, isLoaded] = useLocalStorage<JournalEntry[]>(
    STORAGE_KEYS.JOURNAL_ENTRIES,
    []
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    output: '',
    teamThoughts: '',
    vision: '',
    nextSteps: '',
  });
  
  // Team member notes state
  const [teamMemberNotes, setTeamMemberNotes] = useState<TeamMemberNote[]>([]);
  const [newMemberName, setNewMemberName] = useState('');
  const [showAddMember, setShowAddMember] = useState(false);
  
  // Must-have team members
  const mustHaveMembers = ['Ritwik', 'Nij'];

  // Helper functions for team member notes
  const addTeamMemberNote = (name: string, note: string) => {
    const existingIndex = teamMemberNotes.findIndex(member => member.name === name);
    if (existingIndex >= 0) {
      // Update existing note
      setTeamMemberNotes(prev => prev.map((member, index) => 
        index === existingIndex ? { ...member, note } : member
      ));
    } else {
      // Add new note
      setTeamMemberNotes(prev => [...prev, { name, note }]);
    }
  };

  const removeTeamMemberNote = (name: string) => {
    setTeamMemberNotes(prev => prev.filter(member => member.name !== name));
  };

  const addCustomMember = () => {
    if (newMemberName.trim() && !teamMemberNotes.some(member => member.name === newMemberName.trim())) {
      addTeamMemberNote(newMemberName.trim(), '');
      setNewMemberName('');
      setShowAddMember(false);
    }
  };

  // Initialize must-have members if they don't exist
  const initializeMustHaveMembers = () => {
    const updatedNotes = [...teamMemberNotes];
    mustHaveMembers.forEach(name => {
      if (!updatedNotes.some(member => member.name === name)) {
        updatedNotes.push({ name, note: '' });
      }
    });
    setTeamMemberNotes(updatedNotes);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingEntry) {
      // Update existing entry
      setEntries(entries.map(entry => 
        entry.id === editingEntry.id 
          ? { ...entry, ...formData, teamMemberNotes }
          : entry
      ));
    } else {
      // Create new entry
      const newEntry: JournalEntry = {
        id: Date.now().toString(),
        ...formData,
        teamMemberNotes,
        createdAt: new Date().toISOString(),
      };
      setEntries([newEntry, ...entries]);
    }

    // Reset form
    setFormData({
      date: format(new Date(), 'yyyy-MM-dd'),
      output: '',
      teamThoughts: '',
      vision: '',
      nextSteps: '',
    });
    setTeamMemberNotes([]);
    setNewMemberName('');
    setShowAddMember(false);
    setEditingEntry(null);
    setIsModalOpen(false);
  };

  const handleEdit = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setFormData({
      date: entry.date,
      output: entry.output,
      teamThoughts: entry.teamThoughts,
      vision: entry.vision,
      nextSteps: entry.nextSteps,
    });
    setTeamMemberNotes(entry.teamMemberNotes || []);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this journal entry?')) {
      setEntries(entries.filter(entry => entry.id !== id));
    }
  };

  const handleNewEntry = () => {
    console.log('New Entry button clicked!'); // Debug log
    setEditingEntry(null);
    setFormData({
      date: format(new Date(), 'yyyy-MM-dd'),
      output: '',
      teamThoughts: '',
      vision: '',
      nextSteps: '',
    });
    setTeamMemberNotes([]);
    setNewMemberName('');
    setShowAddMember(false);
    setIsModalOpen(true);
    // Initialize must-have members after modal opens
    setTimeout(initializeMustHaveMembers, 100);
    console.log('Modal should be open:', true); // Debug log
  };

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen">
        <Navigation />
        <main className="ml-64 flex-1 p-8 flex items-center justify-center">
          <div className="text-white/50">Loading...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Navigation />
      
      <main className="ml-64 flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Daily Journal</h1>
            <p className="text-white/60">
              Document your creative process, learnings, and wild ideas
            </p>
          </div>
          <Button onClick={handleNewEntry}>
            <Plus size={20} className="mr-2" />
            New Entry
          </Button>
        </div>

        {/* Journal Entries */}
        <div className="space-y-6">
          {entries.length > 0 ? (
            entries.map((entry) => (
              <Card key={entry.id} glow>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#00B4FF]/10 rounded-lg">
                      <Calendar className="text-[#00B4FF]" size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {format(new Date(entry.date), 'EEEE, MMMM dd, yyyy')}
                      </h3>
                      <p className="text-white/50 text-sm">
                        Created {format(new Date(entry.createdAt), 'h:mm a')}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      className="p-2"
                      onClick={() => handleEdit(entry)}
                    >
                      <Edit size={18} />
                    </Button>
                    <Button
                      variant="ghost"
                      className="p-2 text-red-400 hover:text-red-300"
                      onClick={() => handleDelete(entry.id)}
                    >
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <ListTodo className="text-[#00B4FF]" size={16} />
                      <h4 className="text-white/90 font-medium">Output Summary</h4>
                    </div>
                    <p className="text-white/70 pl-6">{entry.output}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare className="text-[#00B4FF]" size={16} />
                      <h4 className="text-white/90 font-medium">Team Thoughts</h4>
                    </div>
                    <p className="text-white/70 pl-6">{entry.teamThoughts}</p>
                  </div>

                  {/* Team Member Notes Display */}
                  {entry.teamMemberNotes && entry.teamMemberNotes.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <MessageSquare className="text-[#00B4FF]" size={16} />
                        <h4 className="text-white/90 font-medium">Team Member Notes</h4>
                      </div>
                      <div className="pl-6 space-y-3">
                        {entry.teamMemberNotes.map((memberNote, index) => (
                          <div key={index} className="border-l-2 border-[#00B4FF]/30 pl-4">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[#00B4FF] font-medium text-sm">
                                {memberNote.name}
                              </span>
                              {mustHaveMembers.includes(memberNote.name) && (
                                <span className="px-2 py-1 text-xs bg-[#00B4FF]/20 text-[#00B4FF] rounded-full">
                                  Core Team
                                </span>
                              )}
                            </div>
                            <p className="text-white/70 text-sm">{memberNote.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="text-[#FF8C42]" size={16} />
                      <h4 className="text-white/90 font-medium">Vision / Ridiculous Ideas</h4>
                    </div>
                    <p className="text-white/70 pl-6">{entry.vision}</p>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <h4 className="text-white/90 font-medium mb-2">Next Steps</h4>
                    <p className="text-white/70">{entry.nextSteps}</p>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card>
              <div className="text-center py-12">
                <Calendar className="mx-auto mb-4 text-white/30" size={48} />
                <h3 className="text-xl font-semibold text-white mb-2">
                  No journal entries yet
                </h3>
                <p className="text-white/50 mb-6">
                  Start documenting your creative journey today
                </p>
                <Button onClick={handleNewEntry}>
                  <Plus size={20} className="mr-2" />
                  Create First Entry
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingEntry(null);
          }}
          title={editingEntry ? 'Edit Journal Entry' : 'New Journal Entry'}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              type="date"
              label="Date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />

            <Textarea
              label="Output Summary"
              placeholder="What did you film, clip, or edit today?"
              value={formData.output}
              onChange={(e) => setFormData({ ...formData, output: e.target.value })}
              rows={3}
              required
            />

            <Textarea
              label="Team Thoughts"
              placeholder="Key reflections or learnings from the team..."
              value={formData.teamThoughts}
              onChange={(e) => setFormData({ ...formData, teamThoughts: e.target.value })}
              rows={3}
              required
            />

            {/* Team Member Notes Section */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-white">
                Team Member Notes
              </label>
              <p className="text-xs text-white/50 mb-3">
                Individual notes from team members
              </p>
              
              {/* Must-have members and existing notes */}
              {teamMemberNotes.map((member, index) => {
                const isMustHave = mustHaveMembers.includes(member.name);
                return (
                  <div key={member.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-white flex items-center gap-2">
                        {member.name}
                        {isMustHave && (
                          <span className="px-2 py-1 text-xs bg-[#00B4FF]/20 text-[#00B4FF] rounded-full">
                            Core Team
                          </span>
                        )}
                      </label>
                      {!isMustHave && (
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => removeTeamMemberNote(member.name)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-1 px-2 py-1 text-sm"
                        >
                          <Trash2 size={14} />
                        </Button>
                      )}
                    </div>
                    <Textarea
                      placeholder={`${member.name}'s thoughts and notes...`}
                      value={member.note}
                      onChange={(e) => addTeamMemberNote(member.name, e.target.value)}
                      rows={2}
                    />
                  </div>
                );
              })}
              
              {/* Add custom member */}
              {showAddMember ? (
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter team member name"
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addCustomMember()}
                  />
                  <Button
                    type="button"
                    onClick={addCustomMember}
                    className="px-3 py-2 text-sm"
                  >
                    Add
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setShowAddMember(false);
                      setNewMemberName('');
                    }}
                    className="px-3 py-2 text-sm"
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowAddMember(true)}
                  className="text-[#00B4FF] hover:text-[#00B4FF]/80 hover:bg-[#00B4FF]/10"
                >
                  <Plus size={16} className="mr-2" />
                  Add Team Member
                </Button>
              )}
            </div>

            <Textarea
              label="Vision / Ridiculous Ideas"
              placeholder="Unfiltered creative or experimental notes..."
              value={formData.vision}
              onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
              rows={3}
              required
            />

            <Textarea
              label="Next Steps"
              placeholder="What to execute tomorrow..."
              value={formData.nextSteps}
              onChange={(e) => setFormData({ ...formData, nextSteps: e.target.value })}
              rows={3}
              required
            />

            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                {editingEntry ? 'Update Entry' : 'Create Entry'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingEntry(null);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Modal>
      </main>
    </div>
  );
}

