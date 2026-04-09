import { render } from '@testing-library/react';
import { OrdemCard } from './OrdemCard';

test('render ordem', () => {
  const { asFragment } = render(
    <OrdemCard ordem={{ id: 1, cliente: 'Teste' }} />,
  );

  expect(asFragment()).toMatchSnapshot();
});