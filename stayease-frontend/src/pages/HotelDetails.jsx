import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Wifi, Car, Coffee, Dumbbell, Users, Calendar } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const HotelDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 2,
  });

  // Mock hotel data
  const hotel = {
    id: 1,
    name: 'Luxury Beach Resort',
    location: 'Miami, Florida',
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    ],
    price: 299,
    rating: 4.8,
    reviews: 324,
    description: 'Experience luxury at its finest with our beachfront resort featuring world-class amenities, stunning ocean views, and exceptional service. Perfect for romantic getaways, family vacations, or business trips.',
    amenities: [
      { icon: Wifi, name: 'Free Wi-Fi' },
      { icon: Coffee, name: 'Restaurant' },
      { icon: Dumbbell, name: 'Fitness Center' },
      { icon: Car, name: 'Free Parking' },
      { icon: Coffee, name: 'Room Service' },
      { icon: Star, name: 'Spa Services' },
    ],
    rooms: [
      {
        type: 'Standard Room',
        size: '25 m²',
        occupancy: 2,
        price: 299,
        features: ['Ocean View', 'King Bed', 'Mini Bar', 'Balcony'],
      },
      {
        type: 'Deluxe Suite',
        size: '40 m²',
        occupancy: 4,
        price: 449,
        features: ['Ocean View', 'Separate Living Area', 'Jacuzzi', 'Private Terrace'],
      },
      {
        type: 'Presidential Suite',
        size: '80 m²',
        occupancy: 6,
        price: 899,
        features: ['Panoramic View', 'Butler Service', 'Private Pool', 'Kitchen'],
      },
    ],
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate booking process
    setTimeout(() => {
      setLoading(false);
      alert('Booking initiated! (This is a mock implementation)');
    }, 2000);
  };

  const handleInputChange = (field, value) => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Image Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
        <div className="lg:col-span-3">
          <img
            src={hotel.images[selectedImageIndex]}
            alt={hotel.name}
            className="w-full h-64 lg:h-96 object-cover rounded-xl"
          />
        </div>
        <div className="space-y-4">
          {hotel.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`${hotel.name} view ${index + 1}`}
              className={`w-full h-20 lg:h-28 object-cover rounded-lg cursor-pointer transition-opacity duration-200 ${
                selectedImageIndex === index ? 'opacity-100 ring-2 ring-primary-500' : 'opacity-70 hover:opacity-100'
              }`}
              onClick={() => setSelectedImageIndex(index)}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Hotel Information */}
        <div className="lg:col-span-2 space-y-8">
          {/* Basic Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{hotel.name}</h1>
                <p className="text-gray-600 flex items-center">
                  <MapPin size={18} className="mr-2" />
                  {hotel.location}
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-2 mb-1">
                  <div className="flex items-center">
                    {renderStars(hotel.rating)}
                  </div>
                  <span className="font-medium text-gray-900">{hotel.rating}</span>
                </div>
                <p className="text-sm text-gray-600">({hotel.reviews} reviews)</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">{hotel.description}</p>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {hotel.amenities.map((amenity, index) => {
                const Icon = amenity.icon;
                return (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Icon size={20} className="text-primary-600" />
                    <span className="text-gray-700">{amenity.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Room Types */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Room Types</h2>
            <div className="space-y-4">
              {hotel.rooms.map((room, index) => (
                <div key={index} className="card hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-gray-900">{room.type}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{room.size}</span>
                        <span>•</span>
                        <span className="flex items-center">
                          <Users size={14} className="mr-1" />
                          Up to {room.occupancy} guests
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {room.features.map((feature, featureIndex) => (
                          <span
                            key={featureIndex}
                            className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 sm:mt-0 text-right">
                      <div className="text-2xl font-bold text-primary-600">
                        {formatCurrency(room.price)}
                      </div>
                      <div className="text-sm text-gray-600">per night</div>
                      <button className="mt-2 btn-primary">
                        Select Room
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="card sticky top-8">
            <div className="mb-6">
              <div className="flex items-baseline space-x-2 mb-2">
                <span className="text-3xl font-bold text-primary-600">
                  {formatCurrency(hotel.price)}
                </span>
                <span className="text-gray-600">/ night</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="flex items-center">
                  {renderStars(hotel.rating)}
                </div>
                <span className="text-sm text-gray-600">
                  ({hotel.reviews} reviews)
                </span>
              </div>
            </div>

            <form onSubmit={handleBooking} className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Calendar className="inline w-4 h-4 mr-1" />
                    Check-in
                  </label>
                  <input
                    type="date"
                    value={bookingData.checkIn}
                    onChange={(e) => handleInputChange('checkIn', e.target.value)}
                    className="input-field"
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Calendar className="inline w-4 h-4 mr-1" />
                    Check-out
                  </label>
                  <input
                    type="date"
                    value={bookingData.checkOut}
                    onChange={(e) => handleInputChange('checkOut', e.target.value)}
                    className="input-field"
                    min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <Users className="inline w-4 h-4 mr-1" />
                    Guests
                  </label>
                  <select
                    value={bookingData.guests}
                    onChange={(e) => handleInputChange('guests', parseInt(e.target.value))}
                    className="input-field"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    Processing...
                  </>
                ) : (
                  'Reserve Now'
                )}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600">
                Free cancellation for 24 hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;