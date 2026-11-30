import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { useQuery } from '@apollo/client/react';
import PlanificadorPage from './PlanificadorPage';
import { obtenerDestinos } from '../services/destinosService';

jest.mock('../services/destinosService', () => ({
  obtenerDestinos: jest.fn(),
}));

jest.mock('@apollo/client/react', () => ({
  useQuery: jest.fn(),
}));

const destinosMock = [
  {
    id: 'bariloche',
    nombre: 'Bariloche',
    pais: 'Argentina',
    descripcion: 'Lagos cristalinos.',
    actividadesPopulares: ['Circuito Chico'],
  },
  {
    id: 'cusco',
    nombre: 'Cusco',
    pais: 'Perú',
    descripcion: 'Capital histórica.',
    actividadesPopulares: ['Machu Picchu'],
  },
];

const opcionesMock = {
  opcionesViaje: {
    destinoId: 'bariloche',
    vuelos: [
      {
        id: 'v-brc-1',
        aerolinea: 'Sky Airline',
        origen: 'Santiago (SCL)',
        fecha: '2026-12-10',
        precio: 245000,
        disponibilidad: '8 asientos disponibles',
      },
    ],
    hoteles: [
      {
        id: 'h-brc-1',
        nombre: 'Hotel Llao Llao View',
        noches: 4,
        periodoDisponibilidad: '2026-12-10 al 2026-12-14',
        precioNoche: 95000,
        disponibilidad: 'Disponible',
      },
    ],
  },
};

function renderConRuta(ruta = '/destino/bariloche') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/destino/:destinoId" element={<PlanificadorPage />} />
        <Route path="/planificador" element={<PlanificadorPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('PlanificadorPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Valida que los vuelos, hoteles y sus fechas de disponibilidad se rendericen correctamente
  test('renderiza vuelos y hoteles disponibles para el destino seleccionado', async () => {
    obtenerDestinos.mockResolvedValueOnce(destinosMock);
    useQuery.mockReturnValue({
      data: opcionesMock,
      loading: false,
      error: undefined,
      refetch: jest.fn(),
    });

    renderConRuta('/destino/bariloche');

    expect(
      await screen.findByRole('heading', {
        name: /planificación de viaje: bariloche/i,
      })
    ).toBeInTheDocument();

    expect(screen.getByText('Sky Airline')).toBeInTheDocument();
    expect(screen.getByText(/2026-12-10$/)).toBeInTheDocument();
    expect(screen.getByText('Hotel Llao Llao View')).toBeInTheDocument();
    expect(screen.getByText(/4 noches/)).toBeInTheDocument();
    expect(screen.getByText(/2026-12-10 al 2026-12-14/)).toBeInTheDocument();
  });

  // Verifica el mensaje de alerta cuando la ruta recibe un destino que no existe
  test('muestra error cuando el destino no existe en el catálogo', async () => {
    obtenerDestinos.mockResolvedValueOnce(destinosMock);
    useQuery.mockReturnValue({
      data: undefined,
      loading: false,
      error: undefined,
      refetch: jest.fn(),
    });

    renderConRuta('/destino/no-existe');

    expect(
      await screen.findByText(/no figura en el catálogo disponible/i)
    ).toBeInTheDocument();
  });

  // Comprueba el manejo de error cuando falla la API REST de destinos
  test('muestra error al fallar la carga de destinos', async () => {
    obtenerDestinos.mockRejectedValueOnce(new Error('Error de red'));
    useQuery.mockReturnValue({
      data: undefined,
      loading: false,
      error: undefined,
      refetch: jest.fn(),
    });

    renderConRuta('/planificador');

    expect(
      await screen.findByText(/no se pudo cargar la lista de destinos: error de red/i)
    ).toBeInTheDocument();
  });

  // Simula el cambio de destino en el selector y verifica la actualización del valor
  test('cambia el destino seleccionado en el selector', async () => {
    const user = userEvent.setup();
    obtenerDestinos.mockResolvedValueOnce(destinosMock);
    useQuery.mockReturnValue({
      data: opcionesMock,
      loading: false,
      error: undefined,
      refetch: jest.fn(),
    });

    renderConRuta('/destino/bariloche');

    const opcionCusco = await screen.findByRole('option', {
      name: /cusco \(perú\)/i,
    });
    const selector = screen.getByLabelText(/cambiar destino/i);

    await user.selectOptions(selector, opcionCusco);

    expect(selector).toHaveValue('cusco');
  });

  // Valida el despliegue de error en GraphQL y la ejecución de refetch al hacer clic en reintentar
  test('muestra error de consulta GraphQL y ejecuta refetch al reintentar', async () => {
    const user = userEvent.setup();
    const refetchMock = jest.fn();
    obtenerDestinos.mockResolvedValueOnce(destinosMock);
    useQuery.mockReturnValue({
      data: undefined,
      loading: false,
      error: new Error('Failed to fetch'),
      refetch: refetchMock,
    });

    renderConRuta('/destino/bariloche');

    expect(
      await screen.findByText(
        /error de conexión de red al consultar vuelos y hoteles\. intenta nuevamente\./i
      )
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /reintentar consulta/i })
    );

    expect(refetchMock).toHaveBeenCalledTimes(1);
  });
});
