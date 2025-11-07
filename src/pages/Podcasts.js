import Card from '../components/Card';

function Podcasts() {
  const podcasts = [
    { title: 'Crop Rotation Tips', description: 'Learn how to rotate crops for better yield.' },
    { title: 'Organic Farming Podcast', description: 'Discover sustainable organic farming methods.' },
    { title: 'Pest Control Insights', description: 'Tips on preventing pest attacks effectively.' },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Podcasts</h1>
      {podcasts.map((pod, index) => (
        <Card key={index} title={pod.title} description={pod.description} />
      ))}
    </div>
  );
}

export default Podcasts;
