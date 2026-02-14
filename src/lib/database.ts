import { supabase } from './supabase';
import { Event, Expense, Venue } from '../types';

export const database = {
  events: {
    async getAll() {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('event_date', { ascending: false });

      if (error) throw error;
      return data || [];
    },

    async getById(id: string) {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      return data;
    },

    async create(event: Omit<Event, 'id' | 'created_at' | 'updated_at'>) {
      const { data, error } = await supabase
        .from('events')
        .insert([event])
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async update(id: string, updates: Partial<Event>) {
      const { data, error } = await supabase
        .from('events')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async delete(id: string) {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },

    async getStats() {
      const { data: events, error } = await supabase
        .from('events')
        .select('budget, spent, status, event_date');

      if (error) throw error;

      const totalEvents = events?.length || 0;
      const totalBudget = events?.reduce((sum, e) => sum + Number(e.budget), 0) || 0;
      const totalSpent = events?.reduce((sum, e) => sum + Number(e.spent), 0) || 0;
      const upcomingEvents = events?.filter(e =>
        new Date(e.event_date) > new Date() && e.status !== 'cancelled'
      ).length || 0;

      return { totalEvents, totalBudget, totalSpent, upcomingEvents };
    }
  },

  expenses: {
    async getAll() {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      return data || [];
    },

    async getByEventId(eventId: string) {
      const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .eq('event_id', eventId)
        .order('date', { ascending: false });

      if (error) throw error;
      return data || [];
    },

    async create(expense: Omit<Expense, 'id' | 'created_at'>) {
      const { data, error } = await supabase
        .from('expenses')
        .insert([expense])
        .select()
        .single();

      if (error) throw error;

      await this.updateEventSpent(expense.event_id);
      return data;
    },

    async update(id: string, updates: Partial<Expense>) {
      const { data, error } = await supabase
        .from('expenses')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      if (data?.event_id) {
        await this.updateEventSpent(data.event_id);
      }

      return data;
    },

    async delete(id: string) {
      const { data: expense } = await supabase
        .from('expenses')
        .select('event_id')
        .eq('id', id)
        .maybeSingle();

      const { error } = await supabase
        .from('expenses')
        .delete()
        .eq('id', id);

      if (error) throw error;

      if (expense?.event_id) {
        await this.updateEventSpent(expense.event_id);
      }
    },

    async updateEventSpent(eventId: string) {
      const { data: expenses } = await supabase
        .from('expenses')
        .select('amount')
        .eq('event_id', eventId);

      const totalSpent = expenses?.reduce((sum, e) => sum + Number(e.amount), 0) || 0;

      await supabase
        .from('events')
        .update({ spent: totalSpent })
        .eq('id', eventId);
    }
  },

  venues: {
    async getAll() {
      const { data, error } = await supabase
        .from('venues')
        .select('*')
        .order('rating', { ascending: false });

      if (error) throw error;
      return data || [];
    },

    async getById(id: string) {
      const { data, error } = await supabase
        .from('venues')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      return data;
    }
  },

  venueBookings: {
    async getAll() {
      const { data, error } = await supabase
        .from('venue_bookings')
        .select('*, venues(*), events(*)')
        .order('date', { ascending: false });

      if (error) throw error;
      return data || [];
    },

    async create(booking: any) {
      const { data, error } = await supabase
        .from('venue_bookings')
        .insert([booking])
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async update(id: string, updates: any) {
      const { data, error } = await supabase
        .from('venue_bookings')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async delete(id: string) {
      const { error } = await supabase
        .from('venue_bookings')
        .delete()
        .eq('id', id);

      if (error) throw error;
    }
  },

  teamMembers: {
    async getAll() {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('joined_date', { ascending: false });

      if (error) throw error;
      return data || [];
    },

    async create(member: any) {
      const { data, error } = await supabase
        .from('team_members')
        .insert([member])
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async update(id: string, updates: any) {
      const { data, error } = await supabase
        .from('team_members')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },

    async delete(id: string) {
      const { error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id);

      if (error) throw error;
    }
  }
};
