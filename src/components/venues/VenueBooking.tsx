import React, { useState, useEffect } from 'react';
import { MapPin, Users, DollarSign, Calendar, Star, Wifi, Car, Coffee, Music, Camera, Utensils } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../contexts/AuthContext';

interface Venue {
  id: string;
  name: string;
  description: string;
  capacity: number;
  price_per_hour: number;
  location: string;
  amenities: string[];
  image_url: string;
  available: boolean;
  rating: number;
}

interface Booking {
  id: string;
  venue_id: string;
  event_id: string;
  date: string;
  start_time: string;
  end_time: string;
  total_cost: number;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export const VenueBooking: React.FC = () => {
  const { user } = useAuth();
  const [venues, setVenues] = useState<Venue[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  const [formData, setFormData] = useState({
    event_id: '',
    date: '',
    start_time: '',
    end_time: '',
  });

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = () => {
    // Mock venues data
    const mockVenues: Venue[] = [
      {
        id: '1',
        name: 'Grand Ballroom',
        description: 'Elegant ballroom perfect for weddings and corporate events',
        capacity: 300,
        price_per_hour: 5000,
        location: 'Mumbai, Maharashtra',
        amenities: ['WiFi', 'Parking', 'Catering', 'Audio/Visual', 'Air Conditioning'],
        image_url: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
        available: true,
        rating: 4.8
      },
      {
        id: '2',
        name: 'Conference Center',
        description: 'Modern conference facility with state-of-the-art technology',
        capacity: 150,
        price_per_hour: 3500,
        location: 'Delhi, NCR',
        amenities: ['WiFi', 'Projector', 'Parking', 'Coffee Service'],
        image_url: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg',
        available: true,
        rating: 4.6
      },
      {
        id: '3',
        name: 'Garden Pavilion',
        description: 'Beautiful outdoor venue surrounded by lush gardens',
        capacity: 200,
        price_per_hour: 4000,
        location: 'Bangalore, Karnataka',
        amenities: ['Garden Setting', 'Parking', 'Catering', 'Photography Area'],
        image_url: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
        available: true,
        rating: 4.9
      },
      {
        id: '4',
        name: 'Rooftop Terrace',
        description: 'Stunning rooftop venue with city skyline views',
        capacity: 100,
        price_per_hour: 6000,
        location: 'Pune, Maharashtra',
        amenities: ['City View', 'Bar Service', 'WiFi', 'Valet Parking'],
        image_url: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg',
        available: false,
        rating: 4.7
      },
      {
        id: '5',
        name: 'Heritage Palace',
        description: 'Royal palace venue with traditional Indian architecture',
        capacity: 500,
        price_per_hour: 8000,
        location: 'Jaipur, Rajasthan',
        amenities: ['Heritage Setting', 'Royal Decor', 'Traditional Catering', 'Photography', 'Valet Parking'],
        image_url: 'https://images.pexels.com/photos/1586298/pexels-photo-1586298.jpeg',
        available: true,
        rating: 4.9
      },
      {
        id: '6',
        name: 'Beachside Resort',
        description: 'Luxury beachfront venue with ocean views',
        capacity: 250,
        price_per_hour: 7500,
        location: 'Goa',
        amenities: ['Beach Access', 'Ocean View', 'Water Sports', 'Spa Services', 'Parking'],
        image_url: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg',
        available: true,
        rating: 4.8
      },
      {
        id: '7',
        name: 'Mountain Resort',
        description: 'Scenic mountain venue perfect for destination weddings',
        capacity: 180,
        price_per_hour: 6500,
        location: 'Shimla, Himachal Pradesh',
        amenities: ['Mountain View', 'Adventure Activities', 'Bonfire Area', 'Spa', 'Parking'],
        image_url: 'https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg',
        available: true,
        rating: 4.7
      },
      {
        id: '8',
        name: 'Urban Loft',
        description: 'Modern industrial-style venue in the heart of the city',
        capacity: 120,
        price_per_hour: 4500,
        location: 'Hyderabad, Telangana',
        amenities: ['Industrial Decor', 'WiFi', 'Sound System', 'Lighting', 'Parking'],
        image_url: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg',
        available: true,
        rating: 4.6
      },
      {
        id: '9',
        name: 'Lakeside Pavilion',
        description: 'Serene lakeside venue with natural beauty',
        capacity: 200,
        price_per_hour: 5500,
        location: 'Udaipur, Rajasthan',
        amenities: ['Lake View', 'Boat Rides', 'Garden Setting', 'Photography', 'Catering'],
        image_url: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
        available: true,
        rating: 4.8
      },
      {
        id: '10',
        name: 'Corporate Hub',
        description: 'Professional venue for corporate events and conferences',
        capacity: 300,
        price_per_hour: 4000,
        location: 'Chennai, Tamil Nadu',
        amenities: ['Business Center', 'WiFi', 'Projectors', 'Catering', 'Parking'],
        image_url: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg',
        available: true,
        rating: 4.5
      },
      {
        id: '11',
        name: 'Art Gallery Venue',
        description: 'Sophisticated art gallery space for elegant events',
        capacity: 80,
        price_per_hour: 5000,
        location: 'Kolkata, West Bengal',
        amenities: ['Art Displays', 'Ambient Lighting', 'WiFi', 'Catering', 'Valet Service'],
        image_url: 'https://images.pexels.com/photos/1709003/pexels-photo-1709003.jpeg',
        available: false,
        rating: 4.9
      },
      {
        id: '12',
        name: 'Farmhouse Retreat',
        description: 'Rustic farmhouse venue with countryside charm',
        capacity: 150,
        price_per_hour: 3500,
        location: 'Lonavala, Maharashtra',
        amenities: ['Farm Setting', 'Outdoor Games', 'BBQ Area', 'Swimming Pool', 'Parking'],
        image_url: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
        available: true,
        rating: 4.6
      }
    ];

    const storedEvents = localStorage.getItem('demo_events');
    const storedBookings = localStorage.getItem('demo_bookings');
    
    const eventsData = storedEvents ? JSON.parse(storedEvents) : [];
    const bookingsData = storedBookings ? JSON.parse(storedBookings) : [];

    setVenues(mockVenues);
    setEvents(eventsData);
    setBookings(bookingsData);
  };

  const getAmenityIcon = (amenity: string) => {
    const icons: { [key: string]: any } = {
      'WiFi': Wifi,
      'Parking': Car,
      'Catering': Utensils,
      'Coffee Service': Coffee,
      'Audio/Visual': Music,
      'Photography Area': Camera,
      'Projector': Music,
      'Air Conditioning': Coffee,
      'Garden Setting': Coffee,
      'City View': MapPin,
      'Bar Service': Coffee,
      'Valet Parking': Car
    };
    const Icon = icons[amenity] || Coffee;
    return <Icon className="w-4 h-4" />;
  };

  const handleBookVenue = (venue: Venue) => {
    setSelectedVenue(venue);
    setShowBookingForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVenue) return;

    const startTime = new Date(`${formData.date}T${formData.start_time}`);
    const endTime = new Date(`${formData.date}T${formData.end_time}`);
    const hours = (endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60);
    const totalCost = hours * selectedVenue.price_per_hour;

    const newBooking: Booking = {
      id: Date.now().toString(),
      venue_id: selectedVenue.id,
      event_id: formData.event_id,
      date: formData.date,
      start_time: formData.start_time,
      end_time: formData.end_time,
      total_cost: totalCost,
      status: 'pending'
    };

    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('demo_bookings', JSON.stringify(updatedBookings));
    
    // Trigger custom event for real-time updates
    window.dispatchEvent(new CustomEvent('dataUpdated'));

    setShowBookingForm(false);
    setSelectedVenue(null);
    setFormData({
      event_id: '',
      date: '',
      start_time: '',
      end_time: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Venue Booking</h1>
          <p className="text-gray-600">Find and book the perfect venue for your events</p>
        </div>
      </div>

      {/* Booking Form */}
      {showBookingForm && selectedVenue && (
        <Card variant="elevated">
          <CardHeader>
            <h2 className="text-xl font-semibold">Book {selectedVenue.name}</h2>
            <button
              onClick={() => setShowBookingForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event</label>
                <select
                  name="event_id"
                  value={formData.event_id}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select Event</option>
                  {events.map(event => (
                    <option key={event.id} value={event.id}>{event.title}</option>
                  ))}
                </select>
              </div>

              <Input
                label="Date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

              <Input
                label="Start Time"
                name="start_time"
                type="time"
                value={formData.start_time}
                onChange={handleChange}
                required
              />

              <Input
                label="End Time"
                name="end_time"
                type="time"
                value={formData.end_time}
                onChange={handleChange}
                required
              />

              <div className="md:col-span-2 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Rate per hour:</span>
                  <span className="font-medium">₹{selectedVenue.price_per_hour.toLocaleString('en-IN')}</span>
                </div>
                {formData.start_time && formData.end_time && (
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-gray-600">Estimated total:</span>
                    <span className="font-bold text-lg">
                      ₹{(
                        ((new Date(`2024-01-01T${formData.end_time}`).getTime() - 
                          new Date(`2024-01-01T${formData.start_time}`).getTime()) / (1000 * 60 * 60)) * 
                        selectedVenue.price_per_hour
                      ).toLocaleString('en-IN')}
                    </span>
                  </div>
                )}
              </div>

              <div className="md:col-span-2 flex space-x-4">
                <Button type="submit">Book Venue</Button>
                <Button type="button" variant="outline" onClick={() => setShowBookingForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Venues Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {venues.map((venue, index) => (
          <Card 
            key={venue.id} 
            variant="elevated" 
            className="group hover:shadow-2xl transition-all duration-300 overflow-hidden"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={venue.image_url} 
                alt={venue.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span className="text-sm font-medium">{venue.rating}</span>
              </div>
              {!venue.available && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Not Available
                  </span>
                </div>
              )}
            </div>

            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{venue.name}</h3>
                <span className="text-lg font-bold text-purple-600">
                  ₹{venue.price_per_hour.toLocaleString('en-IN')}/hr
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{venue.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-2 text-purple-500" />
                  {venue.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-2 text-blue-500" />
                  Up to {venue.capacity} guests
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Amenities:</p>
                <div className="flex flex-wrap gap-2">
                  {venue.amenities.slice(0, 4).map((amenity, idx) => (
                    <div key={idx} className="flex items-center bg-gray-100 rounded-full px-2 py-1 text-xs">
                      {getAmenityIcon(amenity)}
                      <span className="ml-1">{amenity}</span>
                    </div>
                  ))}
                  {venue.amenities.length > 4 && (
                    <span className="text-xs text-gray-500">+{venue.amenities.length - 4} more</span>
                  )}
                </div>
              </div>

              <Button 
                onClick={() => handleBookVenue(venue)}
                disabled={!venue.available}
                className="w-full"
                variant={venue.available ? 'primary' : 'outline'}
              >
                {venue.available ? 'Book Now' : 'Not Available'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* My Bookings */}
      {bookings.length > 0 && (
        <Card variant="elevated">
          <CardHeader>
            <h2 className="text-xl font-semibold">My Bookings</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookings.map(booking => {
                const venue = venues.find(v => v.id === booking.venue_id);
                const event = events.find(e => e.id === booking.event_id);
                return (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{venue?.name}</h3>
                        <p className="text-sm text-gray-600">
                          {event?.title} • {booking.date} • {booking.start_time} - {booking.end_time}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">₹{booking.total_cost.toLocaleString('en-IN')}</p>
                      <p className={`text-xs ${
                        booking.status === 'confirmed' ? 'text-green-600' : 
                        booking.status === 'pending' ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};