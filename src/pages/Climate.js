import Card from '../components/Card';

function Climate() {
  const updates = [
    { title: 'Rain Forecast', description: 'Expect moderate rain in the northern region tomorrow.' },
    { title: 'Temperature Alert', description: 'High temperatures expected this week, take precautions.' },
    { title: 'Soil Moisture Tips', description: 'Check soil moisture to optimize irrigation.' },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Climate Updates</h1>
      {updates.map((update, index) => (
        <Card key={index} title={update.title} description={update.description} />
      ))}
    </div>
  );
}

export default Climate;
