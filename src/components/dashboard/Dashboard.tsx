import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, DollarSign, MapPin, TrendingUp, Users, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { database } from '../../lib/database';

interface DashboardStats {
  totalEvents: number;
  totalBudget: number;
  totalSpent: number;
  upcomingEvents: number;
}

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats>({
    totalEvents: 0,
    totalBudget: 0,
    totalSpent: 0,
    upcomingEvents: 0,
  });
  const [recentEvents, setRecentEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
      
      // Listen for storage changes to update dashboard in real-time
      const handleStorageChange = () => {
        fetchDashboardData();
      };
      
      window.addEventListener('storage', handleStorageChange);
      
      // Also listen for custom events for same-tab updates
      window.addEventListener('dataUpdated', handleStorageChange);
      
      return () => {
        window.removeEventListener('storage', handleStorageChange);
        window.removeEventListener('dataUpdated', handleStorageChange);
      };
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const [events, statsData] = await Promise.all([
        database.events.getAll(),
        database.events.getStats()
      ]);

      setStats(statsData);
      setRecentEvents(events.slice(0, 3));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Events',
      value: stats.totalEvents,
      icon: Calendar,
      gradient: 'from-purple-500 to-pink-500',
      change: '+12%'
    },
    {
      title: 'Total Budget',
      value: `₹${stats.totalBudget.toLocaleString('en-IN')}`,
      icon: DollarSign,
      gradient: 'from-blue-500 to-cyan-500',
      change: '+8%'
    },
    {
      title: 'Total Spent',
      value: `₹${stats.totalSpent.toLocaleString('en-IN')}`,
      icon: TrendingUp,
      gradient: 'from-emerald-500 to-green-500',
      change: '+15%'
    },
    {
      title: 'Upcoming',
      value: stats.upcomingEvents,
      icon: Clock,
      gradient: 'from-orange-500 to-red-500',
      change: '+3%'
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-20 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="relative overflow-hidden">
        <Card variant="glass" className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white">
          <CardContent className="p-8">
            <div className="relative z-10">
              <h1 className="text-3xl font-bold mb-2">
                Welcome back, {user?.user_metadata?.full_name || 'User'}!
              </h1>
              <p className="text-white/90 mb-6">
                Let's make your next event extraordinary. Here's what's happening with your events.
              </p>
              <Button 
                variant="secondary" 
                className="bg-white/20 hover:bg-white/30 border-white/30"
                onClick={() => navigate('/events')}
              >
                Create New Event
              </Button>
            </div>
            {/* Animated background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} variant="elevated" className="relative overflow-hidden group hover:scale-105">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                    <p className="text-xs text-emerald-600 font-medium">{stat.change} from last month</p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.gradient} rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="elevated">
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">Recent Events</h2>
            <p className="text-gray-600">Your latest event planning activities</p>
          </CardHeader>
          <CardContent>
            {recentEvents.length > 0 ? (
              <div className="space-y-4">
                {recentEvents.map((event, index) => (
                  <div 
                    key={event.id} 
                    className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mr-3">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{event.title}</h3>
                      <p className="text-sm text-gray-600">
                        {new Date(event.event_date).toLocaleDateString()} • {event.guest_count} guests
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">₹{event.budget.toLocaleString('en-IN')}</p>
                      <p className="text-xs text-gray-600">Budget</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No events yet. Create your first event!</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Budget Overview */}
        <Card variant="elevated">
          <CardHeader>
            <h2 className="text-xl font-semibold text-gray-900">Budget Overview</h2>
            <p className="text-gray-600">Track your event spending</p>
              <Button 
                className="mt-4"
                onClick={() => navigate('/events')}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Create Your First Event
              </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-emerald-800">Total Budget</p>
                  <p className="text-2xl font-bold text-emerald-900">₹{stats.totalBudget.toLocaleString('en-IN')}</p>
                </div>
                <DollarSign className="w-8 h-8 text-emerald-600" />
              </div>
              
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-red-800">Total Spent</p>
                  <p className="text-2xl font-bold text-red-900">₹{stats.totalSpent.toLocaleString('en-IN')}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-red-600" />
              </div>
              
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-blue-800">Remaining</p>
                  <p className="text-2xl font-bold text-blue-900">
                    ₹{(stats.totalBudget - stats.totalSpent).toLocaleString('en-IN')}
                  </p>
                </div>
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card variant="elevated">
        <CardHeader>
          <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
          <p className="text-gray-600">Get started with common tasks</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'New Event', icon: Calendar, color: 'purple', action: 'events' },
              { title: 'Add Expense', icon: DollarSign, color: 'blue', action: 'budget' },
              { title: 'Book Venue', icon: MapPin, color: 'emerald', action: 'venues' },
              { title: 'Invite Team', icon: Users, color: 'orange', action: 'team' },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.title}
                  onClick={() => onNavigate(action.action)}
                  variant="outline"
                  className={`p-4 h-auto flex-col space-y-2 border-${action.color}-200 text-${action.color}-600 hover:bg-${action.color}-50`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-sm font-medium">{action.title}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};