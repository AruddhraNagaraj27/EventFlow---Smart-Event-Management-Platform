import React, { useState, useEffect } from 'react';
import { Plus, Users, Mail, Phone, UserCheck, UserX, Crown, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../contexts/AuthContext';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'manager' | 'coordinator' | 'vendor';
  status: 'active' | 'inactive';
  events_assigned: string[];
  joined_date: string;
}

export const TeamManagement: React.FC = () => {
  const { user } = useAuth();
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [showAddMember, setShowAddMember] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'coordinator' as TeamMember['role'],
    events_assigned: [] as string[]
  });

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = () => {
    const storedEvents = localStorage.getItem('demo_events');
    const storedTeam = localStorage.getItem('demo_team');
    
    const eventsData = storedEvents ? JSON.parse(storedEvents) : [];
    const teamData = storedTeam ? JSON.parse(storedTeam) : [
      {
        id: '1',
        name: 'Priya Sharma',
        email: 'priya.sharma@eventpro.com',
        phone: '+91 98765 43210',
        role: 'manager',
        status: 'active',
        events_assigned: ['1', '2'],
        joined_date: '2024-01-15'
      },
      {
        id: '2',
        name: 'Rahul Kumar',
        email: 'rahul.kumar@eventpro.com',
        phone: '+91 87654 32109',
        role: 'coordinator',
        status: 'active',
        events_assigned: ['1'],
        joined_date: '2024-01-20'
      },
      {
        id: '3',
        name: 'Anjali Patel',
        email: 'anjali.patel@vendor.com',
        phone: '+91 76543 21098',
        role: 'vendor',
        status: 'active',
        events_assigned: ['2'],
        joined_date: '2024-02-01'
      }
    ];

    setEvents(eventsData);
    setTeamMembers(teamData);
    localStorage.setItem('demo_team', JSON.stringify(teamData));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newMember: TeamMember = {
      id: Date.now().toString(),
      ...formData,
      status: 'active',
      joined_date: new Date().toISOString().split('T')[0]
    };

    const updatedTeam = [...teamMembers, newMember];
    setTeamMembers(updatedTeam);
    localStorage.setItem('demo_team', JSON.stringify(updatedTeam));

    setShowAddMember(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'coordinator',
      events_assigned: []
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEventAssignment = (eventId: string) => {
    setFormData(prev => ({
      ...prev,
      events_assigned: prev.events_assigned.includes(eventId)
        ? prev.events_assigned.filter(id => id !== eventId)
        : [...prev.events_assigned, eventId]
    }));
  };

  const toggleMemberStatus = (memberId: string) => {
    const updatedTeam = teamMembers.map(member =>
      member.id === memberId
        ? { ...member, status: member.status === 'active' ? 'inactive' : 'active' }
        : member
    );
    setTeamMembers(updatedTeam);
    localStorage.setItem('demo_team', JSON.stringify(updatedTeam));
  };

  const getRoleIcon = (role: string) => {
    const icons = {
      admin: Crown,
      manager: Shield,
      coordinator: Users,
      vendor: UserCheck
    };
    const Icon = icons[role as keyof typeof icons] || Users;
    return <Icon className="w-5 h-5" />;
  };

  const getRoleColor = (role: string) => {
    const colors = {
      admin: 'bg-red-100 text-red-800',
      manager: 'bg-blue-100 text-blue-800',
      coordinator: 'bg-green-100 text-green-800',
      vendor: 'bg-purple-100 text-purple-800'
    };
    return colors[role as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Team Management</h1>
          <p className="text-gray-600">Manage your event planning team and assignments</p>
        </div>
        <Button onClick={() => setShowAddMember(true)} className="flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Add Team Member
        </Button>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: 'Total Members', value: teamMembers.length, color: 'blue' },
          { title: 'Active Members', value: teamMembers.filter(m => m.status === 'active').length, color: 'green' },
          { title: 'Managers', value: teamMembers.filter(m => m.role === 'manager').length, color: 'purple' },
          { title: 'Coordinators', value: teamMembers.filter(m => m.role === 'coordinator').length, color: 'orange' }
        ].map((stat, index) => (
          <Card key={stat.title} variant="elevated" className="hover:scale-105 transition-transform">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                  <Users className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Member Form */}
      {showAddMember && (
        <Card variant="elevated">
          <CardHeader>
            <h2 className="text-xl font-semibold">Add Team Member</h2>
            <button
              onClick={() => setShowAddMember(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter full name"
              />

              <Input
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter email address"
              />

              <Input
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+91 XXXXX XXXXX"
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="coordinator">Coordinator</option>
                  <option value="manager">Manager</option>
                  <option value="vendor">Vendor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Assign to Events</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {events.map(event => (
                    <label key={event.id} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.events_assigned.includes(event.id)}
                        onChange={() => handleEventAssignment(event.id)}
                        className="mr-2"
                      />
                      <span className="text-sm">{event.title}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 flex space-x-4">
                <Button type="submit">Add Member</Button>
                <Button type="button" variant="outline" onClick={() => setShowAddMember(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member, index) => (
          <Card 
            key={member.id} 
            variant="elevated" 
            className="group hover:shadow-2xl transition-all duration-300"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-lg">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                    <div className="flex items-center">
                      {getRoleIcon(member.role)}
                      <span className="ml-1">{member.role}</span>
                    </div>
                  </span>
                  <button
                    onClick={() => toggleMemberStatus(member.id)}
                    className={`p-1 rounded-full ${
                      member.status === 'active' ? 'text-green-600 hover:bg-green-100' : 'text-red-600 hover:bg-red-100'
                    }`}
                  >
                    {member.status === 'active' ? <UserCheck className="w-4 h-4" /> : <UserX className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">{member.name}</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Mail className="w-4 h-4 mr-2 text-purple-500" />
                  {member.email}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2 text-blue-500" />
                  {member.phone}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Assigned Events:</p>
                {member.events_assigned.length > 0 ? (
                  <div className="space-y-1">
                    {member.events_assigned.map(eventId => {
                      const event = events.find(e => e.id === eventId);
                      return event ? (
                        <div key={eventId} className="text-xs bg-gray-100 rounded px-2 py-1">
                          {event.title}
                        </div>
                      ) : null;
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500">No events assigned</p>
                )}
              </div>

              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Joined: {new Date(member.joined_date).toLocaleDateString()}</span>
                <span className={`px-2 py-1 rounded-full ${
                  member.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {member.status}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {teamMembers.length === 0 && !showAddMember && (
        <Card variant="glass" className="text-center py-12">
          <CardContent>
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No team members yet</h3>
            <p className="text-gray-600 mb-6">Add your first team member to start collaborating!</p>
            <Button onClick={() => setShowAddMember(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add First Team Member
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};