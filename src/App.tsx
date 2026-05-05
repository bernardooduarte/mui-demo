import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  TextField,
} from '@mui/material';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

export default function App() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <RocketLaunchIcon sx={{ mr: 1 }} />
          <Typography variant="h6">MUI Demo</Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md">
        <Box sx={{ py: 6, textAlign: 'center' }}>
          <Typography variant="h3" gutterBottom>
            Aprendendo Material UI
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Uma aplicação React feita com componentes MUI.
          </Typography>

          <Button variant="contained" size="large">
            Começar agora
          </Button>
        </Box>

        <Grid container spacing={2}>
          {['Componentes', 'Tema', 'Deploy'].map((item) => (
            <Grid size={{ xs: 12, md: 4 }} key={item}>
              <Card>
                <CardContent>
                  <Typography variant="h5">{item}</Typography>
                  <Typography color="text.secondary">
                    Aprenda criando, editando e publicando.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ my: 4 }}>
          <TextField fullWidth label="Seu próximo componente" />
        </Box>
      </Container>
    </>
  );
}