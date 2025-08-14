import { useState } from 'react';
import { Calendar, MapPin, Users, Clock, Star } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/helpers';

const Bookings = () => {
  // Mock bookings data
  const [bookings] = useState([
    {
      id: 'BK001',
      hotelName: 'Luxury Beach Resort',
      location: 'Miami, Florida',
      image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      checkIn: '2024-03-15',
      checkOut: '2024-03-20',
      guests: 2,
      status: 'confirmed',
      totalAmount: 1495,
      bookingDate: '2024-02-10',
      rating: null,
    },
    {
      id: 'BK002',
      hotelName: 'Mountain View Lodge',
      location: 'Aspen, Colorado',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      checkIn: '2024-01-10',
      checkOut: '2024-01-15',
      guests: 4,
      status: 'completed',
      totalAmount: 945,
      bookingDate: '2023-12-20',
      rating: 4.8,
    },
    {
      id: 'BK003',
      hotelName: 'City Center Hotel',
      location: 'New York, NY',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      checkIn: '2024-04-01',
      checkOut: '2024-04-05',
      guests: 1,
      status: 'pending',
      totalAmount: 1036,
      bookingDate: '2024-02-25',
      rating: null,
    },
  ]);

  const [activeTab, setActiveTab] = useState('all');

  const getStatusBadge = (status) => {
    const statusConfig = {
      confirmed: { color: 'bg-green-100 text-green-800', label: 'Confirmed' },
      pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
      completed: { color: 'bg-blue-100 text-blue-800', label: 'Completed' },
      cancelled: { color: 'bg-red-100 text-red-800', label: 'Cancelled' },
    };

    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const filteredBookings = bookings.filter(booking => {
    if (activeTab === 'all') return true;
    return booking.status === activeTab;
  });

  const tabs = [
    { id: 'all', label: 'All Bookings' },
    { id: 'confirmed', label: 'Confirmed' },
    { id: 'completed', label: 'Completed' },
    { id: 'pending', label: 'Pending' },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={16}
        className={`${
          index < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
        <p className="text-gray-600 mt-2">Manage your hotel reservations</p>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <nav className="flex space-x-8 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Bookings List */}
      <div className="space-y-6">
        {filteredBookings.length === 0 ? (
          <div className="text-center py-12">
            <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
            <p className="text-gray-600">You don't have any bookings in this category yet.</p>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <div key={booking.id} className="card hover:shadow-lg transition-shadow duration-300">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="lg:w-1/4">
                  <img
                    src={booking.image}
                    alt={booking.hotelName}
                    className="w-full h-40 lg:h-32 object-cover rounded-lg"
                  />
                </div>

                <div className="lg:w-3/4 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {booking.hotelName}
                        </h3>
                        {getStatusBadge(booking.status)}
                      </div>
                      <p className="text-gray-600 flex items-center">
                        <MapPin size={16} className="mr-1" />
                        {booking.location}
                      </p>
                    </div>
                    <div className="text-right mt-4 sm:mt-0">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatCurrency(booking.totalAmount)}
                      </div>
                      <div className="text-sm text-gray-600">
                        Booking ID: {booking.id}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Calendar size={16} className="mr-2" />
                      <div>
                        <div className="font-medium text-gray-900">Check-in</div>
                        <div>{formatDate(booking.checkIn)}</div>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar size={16} className="mr-2" />
                      <div>
                        <div className="font-medium text-gray-900">Check-out</div>
                        <div>{formatDate(booking.checkOut)}</div>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users size={16} className="mr-2" />
                      <div>
                        <div className="font-medium text-gray-900">Guests</div>
                        <div>{booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center text-sm text-gray-600">
                    <Clock size={16} className="mr-2" />
                    <span>Booked on {formatDate(booking.bookingDate)}</span>
                  </div>

                  {booking.status === 'completed' && booking.rating && (
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-700">Your rating:</span>
                      <div className="flex items-center">
                        {renderStars(booking.rating)}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{booking.rating}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                    {booking.status === 'confirmed' && (
                      <>
                        <button className="btn-primary">
                          View Voucher
                        </button>
                        <button className="btn-secondary">
                          Modify Booking
                        </button>
                        <button className="text-red-600 hover:text-red-800 px-4 py-2 border border-red-300 rounded-lg hover:bg-red-50 transition-colors duration-200">
                          Cancel
                        </button>
                      </>
                    )}
                    
                    {booking.status === 'completed' && !booking.rating && (
                      <button className="btn-primary">
                        Rate Your Stay
                      </button>
                    )}
                    
                    {booking.status === 'pending' && (
                      <>
                        <button className="btn-primary">
                          Complete Payment
                        </button>
                        <button className="btn-secondary">
                          Cancel Booking
                        </button>
                      </>
                    )}
                    
                    <button className="btn-secondary">
                      Contact Hotel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Bookings;