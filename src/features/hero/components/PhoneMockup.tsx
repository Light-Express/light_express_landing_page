import { Bell, ClipboardList, House, MapPin, Package, Pill, ShoppingBag, ShoppingBasket, Sparkles, SunMoon, UserRound, Zap } from 'lucide-react';
import styled from 'styled-components';
import { float, glass, media } from '@/theme';
import { heroContent } from '../data/content';
import { BoltEmblem } from './BoltEmblem';
import { RouteMap } from './RouteMap';

const Stage = styled.div`
  position: relative;
  width: 282px;
  text-align: left;
  animation: ${float} 6s ease-in-out infinite;
  user-select: none;
`;

const Emblem = styled.div`
  position: absolute;
  top: -40px;
  left: -18px;
  z-index: 1;

  ${media('sm')} {
    top: -46px;
    left: -46px;
  }
`;

const Device = styled.div`
  padding: 9px;
  border-radius: 46px;
  background: linear-gradient(160deg, #3a4356, #0b0f17 45%, #2a3446);
  box-shadow: 0 30px 70px -20px rgba(0, 0, 0, 0.45), ${({ theme }) => theme.glow};
`;

const Screen = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 548px;
  overflow: hidden;
  padding: 10px 12px 12px;
  border-radius: 38px;
  background: radial-gradient(
    ellipse 110% 75% at 50% 0%,
    ${({ theme }) => theme.colors.bgGradient[0]},
    ${({ theme }) => theme.colors.bgGradient[1]}
  );
  font-size: 11px;
  line-height: 1.35;
`;

const Island = styled.div`
  width: 78px;
  height: 22px;
  margin: 0 auto;
  flex: none;
  border-radius: 999px;
  background: #05070a;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  strong { flex: 1; font-size: 15px; }
`;

const Round = styled.span`
  ${glass}
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
`;

const Card = styled.div`
  ${glass}
  position: relative;
  padding: 13px;
  border-radius: 18px;
`;

const Corner = styled.i`
  position: absolute;
  width: 11px;
  height: 11px;
  border: 0 solid ${({ theme }) => theme.colors.accent};

  &:nth-of-type(1) { top: 6px; left: 6px; border-width: 2px 0 0 2px; border-top-left-radius: 6px; }
  &:nth-of-type(2) { top: 6px; right: 6px; border-width: 2px 2px 0 0; border-top-right-radius: 6px; }
  &:nth-of-type(3) { bottom: 6px; left: 6px; border-width: 0 0 2px 2px; border-bottom-left-radius: 6px; }
  &:nth-of-type(4) { bottom: 6px; right: 6px; border-width: 0 2px 2px 0; border-bottom-right-radius: 6px; }
`;

const CardTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 16px;
  font-weight: 700;

  svg { color: ${({ theme }) => theme.colors.accent}; }
`;

const Muted = styled.span`
  display: block;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const ActionPill = styled.span<{ $primary?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 34px;
  margin-top: 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  background: ${({ theme, $primary }) => ($primary ? theme.colors.accent : theme.colors.glass)};
  color: ${({ theme, $primary }) => ($primary ? theme.colors.onAccent : theme.colors.textPrimary)};
  border: 1px solid ${({ theme }) => theme.colors.borderSpecular};
`;

const Tiles = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;

const Tile = styled.div<{ $soon?: boolean }>`
  ${glass}
  display: grid;
  justify-items: center;
  gap: 5px;
  padding: 10px 2px 8px;
  border-radius: 15px;
  font-weight: 600;
  opacity: ${({ $soon }) => ($soon ? 0.72 : 1)};

  svg { color: ${({ theme, $soon }) => ($soon ? theme.colors.textSecondary : theme.colors.accent)}; }
  small {
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 8px;
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.onAccent};
  }
`;

const TabBar = styled.div`
  ${glass}
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  margin-top: auto;
  padding: 8px 4px;
  border-radius: 999px;
  font-size: 8.5px;
`;

const Tab = styled.span<{ $active?: boolean }>`
  display: grid;
  justify-items: center;
  gap: 2px;
  color: ${({ theme, $active }) => ($active ? theme.colors.textPrimary : theme.colors.textSecondary)};
  font-weight: ${({ $active }) => ($active ? 600 : 500)};

  svg { color: ${({ theme, $active }) => ($active ? theme.colors.accent : 'currentColor')}; }
`;

const TABS = [
  { label: 'Home', Icon: House },
  { label: 'Orders', Icon: ClipboardList },
  { label: 'Shopping', Icon: ShoppingBag },
  { label: 'Plans', Icon: Sparkles },
  { label: 'Account', Icon: UserRound },
];

/** An illustration of the app's home screen, drawn in HTML. It follows the page theme. */
export function PhoneMockup() {
  return (
    <Stage role="img" aria-label={heroContent.previewLabel}>
      <Emblem>
        <BoltEmblem size={112} />
      </Emblem>
      <Device>
        <Screen>
          <Island />
          <Header>
            <strong>Good morning</strong>
            <Round><SunMoon size={13} /></Round>
            <Round><MapPin size={13} /></Round>
            <Round><Bell size={13} /></Round>
          </Header>

          <Card>
            <Corner /><Corner /><Corner /><Corner />
            <CardTitle>
              <Package size={20} /> Send a package
            </CardTitle>
            <Muted>Flat prices anywhere in Uyo. Add as many drop-offs as you need.</Muted>
            <ActionPill $primary>Standard</ActionPill>
            <ActionPill>
              <Zap size={12} /> Express
            </ActionPill>
          </Card>

          <Card>
            <strong>Rider on the way</strong>
            <Muted>Live tracking</Muted>
            <RouteMap />
          </Card>

          <Tiles>
            <Tile>
              <Package size={20} /> Deliveries <small>Active</small>
            </Tile>
            <Tile $soon>
              <ShoppingBasket size={20} /> Groceries <small>Soon</small>
            </Tile>
            <Tile $soon>
              <Pill size={20} /> Drugs <small>Soon</small>
            </Tile>
          </Tiles>

          <TabBar>
            {TABS.map(({ label, Icon }, index) => (
              <Tab key={label} $active={index === 0}>
                <Icon size={15} />
                {label}
              </Tab>
            ))}
          </TabBar>
        </Screen>
      </Device>
    </Stage>
  );
}
