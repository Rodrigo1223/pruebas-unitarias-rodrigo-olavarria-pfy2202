import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import DestinosPage from './DestinosPage';
import { obtenerDestinos } from '../services/destinosService';

jest.mock('../services/destinosService', () => ({
  obtenerDestinos: jest.fn(),
}));

const destinosMock = [
  {
    id: 'bariloche',
    nombre: 'Bariloche',
    pais: 'Argentina',
    descripcion: 'Lagos cristalinos, bosques andinos y centros de ski.',
    actividadesPopulares: ['Circuito Chico'],
  },
  {
    id: 'cusco',
    nombre: 'Cusco',
    pais: 'Perú',
    descripcion: 'Capital histórica del Imperio Inca.',
    actividadesPopulares: ['Excursión a Machu Picchu'],
  },
];

describe('DestinosPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('muestra el estado de carga y luego renderiza los destinos obtenidos', async () => {
    obtenerDestinos.mockResolvedValueOnce(destinosMock);

    render(
      <MemoryRouter>
        <DestinosPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/cargando destinos disponibles/i)).toBeInTheDocument();

    expect(await screen.findByText('Bariloche')).toBeInTheDocument();
    expect(screen.getByText('Cusco')).toBeInTheDocument();
    expect(
      screen.queryByText(/cargando destinos disponibles/i)
    ).not.toBeInTheDocument();
  });

  test('muestra mensaje de error y permite reintentar la consulta', async () => {
    const user = userEvent.setup();
    obtenerDestinos
      .mockRejectedValueOnce(new Error('Falla al obtener destinos'))
      .mockResolvedValueOnce(destinosMock);

    render(
      <MemoryRouter>
        <DestinosPage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/falla al obtener destinos/i)
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /reintentar consulta/i })
    );

    expect(await screen.findByText('Bariloche')).toBeInTheDocument();
    await waitFor(() => {
      expect(obtenerDestinos).toHaveBeenCalledTimes(2);
    });
  });
});