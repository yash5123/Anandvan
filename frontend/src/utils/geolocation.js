/**
 * Detect the user's current city, state, and pincode via browser GPS
 * and the zero-key BigDataCloud reverse-geocoding API.
 * @returns {Promise<{city: string, state: string, pincode: string}>}
 */
export const detectUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`
          );
          const data = await res.json();
          resolve({
            city: data.city || data.locality || data.principalSubdivision || '',
            state: data.principalSubdivision || '',
            pincode: data.postcode || '',
          });
        } catch {
          reject(new Error('Failed to fetch location data. Please try again.'));
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          reject(new Error('Location access denied. Please allow location in your browser settings.'));
        } else {
          reject(new Error('Could not get your location. Please enter it manually.'));
        }
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  });
};
