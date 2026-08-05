'use client';

import { useState, useEffect } from 'react';

export default function ServicesPage() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSurveys();
  }, []);

  const fetchSurveys = async () => {
    try {
      // Replace with actual API endpoint
      const response = await fetch('/api/surveys');
      const data = await response.json();
      setSurveys(data);
    } catch (error) {
      console.error('Error fetching surveys:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8">Loading surveys...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Survey Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {surveys.map((survey) => (
          <div key={survey.id} className="p-6 border rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">{survey.title}</h2>
            <p className="text-gray-600 mb-4">{survey.description}</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Start Survey
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
