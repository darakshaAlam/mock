import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, Filter, MapPin, Star, Wifi, Car, Coffee, Dumbbell } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    location: searchParams.get('location') || '',
    checkIn: searchParams.get('checkIn') || '',
    checkOut: searchParams.get('checkOut') || '',
    guests: parseInt(searchParams.get('guests')) || 2,
    priceRange: [0, 1000],
    amenities: [],
    rating: 0,
  });
  const [showFilters, setShowFilters] = useState(false);

  // Mock search results
  const [searchResults] = useState([
    {
      id: 1,
      name: 'Luxury Beach Resort',
      location: 'Miami, Florida',
      image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 299,
      rating: 4.8,
      reviews: 324,
      amenities: ['Wifi', 'Pool', 'Spa', 'Restaurant'],
      description: 'Beachfront luxury resort with world-class amenities and stunning ocean views.',
    },
    {
      id: 2,
      name: 'Mountain View Lodge',
      location: 'Aspen, Colorado',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 189,
      rating: 4.6,
      reviews: 256,
      amenities: ['Wifi', 'Gym', 'Restaurant', 'Parking'],
      description: 'Cozy mountain lodge perfect for skiing and outdoor adventures.',
    },
    {
      id: 3,
      name: 'City Center Hotel',
      location: 'New York, NY',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      price: 259,
      rating: 4.7,
      reviews: 892,
      amenities: ['Wifi', 'Gym', 'Business Center', 'Concierge'],
      description: 'Modern hotel in the heart of the city with premium business facilities.',
    },
  ]);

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

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Update URL params
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value && key !== 'priceRange' && key !== 'amenities') {
        params.set(key, value);
      }
    });
    setSearchParams(params);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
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
      {/* Search Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline w-4 h-4 mr-1" />
                Location
              </label>
              <input
                type="text"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                placeholder="Where are you going?"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-in
              </label>
              <input
                type="date"
                value={filters.checkIn}
                onChange={(e) => handleFilterChange('checkIn', e.target.value)}
                className="input-field"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-out
              </label>
              <input
                type="date"
                value={filters.checkOut}
                onChange={(e) => handleFilterChange('checkOut', e.target.value)}
                className="input-field"
                min={filters.checkIn || new Date().toISOString().split('T')[0]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Guests
              </label>
              <select
                value={filters.guests}
                onChange={(e) => handleFilterChange('guests', parseInt(e.target.value))}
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

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <SearchIcon size={18} />
                  <span>Search Hotels</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <Filter size={18} />
              <span>Filters</span>
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="border-t border-gray-200 pt-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="50"
                      value={filters.priceRange[1]}
                      onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>$0</span>
                      <span>{formatCurrency(filters.priceRange[1])}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Minimum Rating</h4>
                  <select
                    value={filters.rating}
                    onChange={(e) => handleFilterChange('rating', parseFloat(e.target.value))}
                    className="input-field"
                  >
                    <option value={0}>Any Rating</option>
                    <option value={3}>3+ Stars</option>
                    <option value={4}>4+ Stars</option>
                    <option value={4.5}>4.5+ Stars</option>
                  </select>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Amenities</h4>
                  <div className="space-y-2">
                    {['Wifi', 'Pool', 'Gym', 'Parking', 'Restaurant'].map((amenity) => (
                      <label key={amenity} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.amenities.includes(amenity)}
                          onChange={(e) => {
                            const newAmenities = e.target.checked
                              ? [...filters.amenities, amenity]
                              : filters.amenities.filter(a => a !== amenity);
                            handleFilterChange('amenities', newAmenities);
                          }}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Search Results */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Search Results ({searchResults.length})
          </h2>
          <select className="input-field w-auto">
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating: High to Low</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <LoadingSpinner size="lg" />
            <p className="mt-4 text-gray-600">Finding the best hotels for you...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {searchResults.map((hotel) => (
              <div key={hotel.id} className="card hover:shadow-lg transition-shadow duration-300">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-48 md:h-full object-cover rounded-lg"
                    />
                  </div>
                  
                  <div className="md:w-2/3 space-y-4">
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 hover:text-primary-600 transition-colors duration-200">
                            {hotel.name}
                          </h3>
                          <p className="text-gray-600 flex items-center mt-1">
                            <MapPin size={14} className="mr-1" />
                            {hotel.location}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary-600">
                            {formatCurrency(hotel.price)}
                          </div>
                          <div className="text-sm text-gray-600">per night</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 mt-2">
                        <div className="flex items-center">
                          {renderStars(hotel.rating)}
                        </div>
                        <span className="font-medium text-gray-900">{hotel.rating}</span>
                        <span className="text-gray-600">({hotel.reviews} reviews)</span>
                      </div>
                    </div>

                    <p className="text-gray-700">{hotel.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {hotel.amenities.map((amenity) => {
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
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>Free cancellation</span>
                        <span>•</span>
                        <span>No prepayment needed</span>
                      </div>
                      <button className="btn-primary">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;