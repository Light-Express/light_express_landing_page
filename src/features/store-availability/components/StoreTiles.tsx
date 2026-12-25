import styled from 'styled-components';
import { media } from '@/theme';
import { stores } from '../data/stores';
import { StoreTile } from './StoreTile';

const List = styled.ul`
  display: grid;
  grid-template-columns: minmax(0, 15rem);
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(3)};
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;

  ${media('sm')} {
    grid-template-columns: repeat(2, minmax(0, 14rem));
  }
`;

export function StoreTiles() {
  return (
    <List aria-label="App availability">
      {stores.map((store) => (
        <li key={store.id}>
          <StoreTile store={store} />
        </li>
      ))}
    </List>
  );
}
