import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Star, Wifi, Car, Coffee, Dumbbell } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Home = () => {
  const navigate = useNavigate();
  const [searchForm, setSearchForm] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: 2,
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const searchParams = new URLSearchParams(searchForm);
    navigate(`/search?${searchParams.toString()}`);
  };

  const handleInputChange = (field, value) => {
    setSearchForm(prev => ({ ...prev, [field]: value }));
  };

  // Mock featured hotels data
  const featuredHotels = [
    {
      id: 1,
      name: 'Luxury Beach Resort',
      location: 'Miami, Florida',
      image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 299,
      rating: 4.8,
      amenities: ['Wifi', 'Pool', 'Spa', 'Restaurant'],
    },
    {
      id: 2,
      name: 'Mountain View Lodge',
      location: 'Aspen, Colorado',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 189,
      rating: 4.6,
      amenities: ['Wifi', 'Gym', 'Restaurant', 'Parking'],
    },
    {
      id: 3,
      name: 'City Center Hotel',
      location: 'New York, NY',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 259,
      rating: 4.7,
      amenities: ['Wifi', 'Gym', 'Business Center', 'Concierge'],
    },
  ];

  const amenityIcons = {
    Wifi: Wifi,
    Pool: Coffee,
    Spa: Star,
    Restaurant: Coffee,
    Gym: Dumbbell,
    Parking: Car,
    'Business Center': Coffee,
    Concierge: Star,
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div 
          className="relative bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
          }}
        >
          <div className="absolute inset-0 bg-primary-900 bg-opacity-70"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Find Your Perfect Stay
              </h1>
              <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
                Discover unique accommodations and create unforgettable memories around the world
              </p>
            </div>

            {/* Search Form */}
            <div className="max-w-4xl mx-auto">
              <form onSubmit={handleSearchSubmit} className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  {/* Location */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      <MapPin className="inline w-4 h-4 mr-1" />
                      Location
                    </label>
                    <input
                      type="text"
                      value={searchForm.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="Where are you going?"
                      className="input-field"
                    />
                  </div>

                  {/* Check-in */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      <Calendar className="inline w-4 h-4 mr-1" />
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={searchForm.checkIn}
                      onChange={(e) => handleInputChange('checkIn', e.target.value)}
                      className="input-field"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  {/* Check-out */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      <Calendar className="inline w-4 h-4 mr-1" />
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={searchForm.checkOut}
                      onChange={(e) => handleInputChange('checkOut', e.target.value)}
                      className="input-field"
                      min={searchForm.checkIn || new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  {/* Guests */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      <Users className="inline w-4 h-4 mr-1" />
                      Guests
                    </label>
                    <select
                      value={searchForm.guests}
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

                <button type="submit" className="w-full btn-primary flex items-center justify-center space-x-2">
                  <Search size={20} />
                  <span>Search Hotels</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Hotels */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Hotels
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked selection of exceptional accommodations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredHotels.map((hotel) => (
            <div key={hotel.id} className="card group hover:shadow-lg transition-shadow duration-300">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-lg shadow-md">
                  <div className="flex items-center space-x-1">
                    <Star size={14} className="text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{hotel.rating}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-200">
                    {hotel.name}
                  </h3>
                  <p className="text-gray-600 flex items-center">
                    <MapPin size={14} className="mr-1" />
                    {hotel.location}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {hotel.amenities.slice(0, 3).map((amenity) => {
                    const Icon = amenityIcons[amenity] || Coffee;
                    return (
                      <span
                        key={amenity}
                        className="flex items-center space-x-1 text-xs bg-gray-100 px-2 py-1 rounded-full"
                      >
                        <Icon size={12} />
                        <span>{amenity}</span>
                      </span>
                    );
                  })}
                  {hotel.amenities.length > 3 && (
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                      +{hotel.amenities.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex justify-between items-center pt-2">
                  <div>
                    <span className="text-2xl font-bold text-primary-600">
                      {formatCurrency(hotel.price)}
                    </span>
                    <span className="text-gray-600 text-sm"> / night</span>
                  </div>
                  <Link
                    to={`/hotels/${hotel.id}`}
                    className="btn-primary"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose StayEase */}
      <section className="bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose StayEase?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We make booking your perfect accommodation simple, secure, and rewarding
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Search,
                title: 'Easy Search',
                description: 'Find the perfect accommodation with our advanced search filters and personalized recommendations.',
              },
              {
                icon: Star,
                title: 'Verified Quality',
                description: 'All our properties are verified and rated by real guests to ensure the highest quality standards.',
              },
              {
                icon: Users,
                title: '24/7 Support',
                description: 'Our dedicated support team is available around the clock to assist with any questions or concerns.',
              },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon size={32} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;