import { Card as MuiCard, CardContent, Typography } from '@mui/material';

function Card({ title, description }) {
  return (
    <MuiCard style={{ margin: '10px', padding: '10px' }}>
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2">{description}</Typography>
      </CardContent>
    </MuiCard>
  );
}

export default Card;
