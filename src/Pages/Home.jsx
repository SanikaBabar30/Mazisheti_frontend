import React from 'react';

const Home = () => {
  return (
    <section className="text-center py-10 px-4">
      <h2 className="text-3xl font-bold text-emerald-700">
        Know Your Crops Better with Mazisheti
      </h2>
      <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
        Mazisheti helps farmers plan and grow better by providing crop-wise schedules, seasonal guides, and agricultural updates. Whether you are growing fruits or grains, you’ll find trusted information, government recommendations, and best practices all in one place — in Marathi and English.
      </p>

      <div className="mt-6">
        <a
          href="/crops"
          className="inline-block bg-emerald-600 text-white px-6 py-2 rounded hover:bg-emerald-700 transition"
        >
          View Crop Information
        </a>
      </div>
    </section>
  );
};

export default Home;
