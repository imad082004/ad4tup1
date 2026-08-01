const API_KEY = '5091544ac3dc8a733efcbbbe0abb68e805d63be22f6b3f76';
const API_URL = '/api/v2';

export interface SmmService {
  service: string;
  name: string;
  type: string;
  category: string;
  rate: string;
  min: string;
  max: string;
  refill?: boolean;
  cancel?: boolean;
}

export const fetchServices = async (): Promise<SmmService[]> => {
  try {
    const formData = new URLSearchParams();
    formData.append('key', API_KEY);
    formData.append('action', 'services');

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString()
    });
    
    const data = await response.json();
    if (data.error) {
      console.error('API Error:', data.error);
      return [];
    }
    return data as SmmService[];
  } catch (error) {
    console.error('Fetch error:', error);
    return [];
  }
};

export const placeOrder = async (service: string, link: string, quantity: number) => {
  try {
    const formData = new URLSearchParams();
    formData.append('key', API_KEY);
    formData.append('action', 'add');
    formData.append('service', service);
    formData.append('link', link);
    formData.append('quantity', quantity.toString());

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString()
    });
    
    const text = await response.text();
    console.log("Raw API Response:", text);
    try {
      return JSON.parse(text);
    } catch (e) {
      console.error("Failed to parse JSON. Raw text was:", text);
      return { error: 'Connection failed (Invalid API Response)' };
    }
  } catch (error) {
    console.error('Order error:', error);
    return { error: 'Connection failed' };
  }
};
