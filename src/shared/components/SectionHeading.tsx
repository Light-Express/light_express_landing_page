import styled from 'styled-components';

const Root = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  max-width: 40rem;
  margin: 0 auto ${({ theme }) => theme.spacing(10)};
  text-align: center;
`;

const Eyebrow = styled.p`
  color: ${({ theme }) => theme.colors.accentTextSmall};
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const Title = styled.h2`
  font-size: clamp(1.75rem, 5vw, 2.5rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
`;

const Text = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.0625rem;
`;

export interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  text?: string;
}

export function SectionHeading({ id, eyebrow, title, text }: SectionHeadingProps) {
  return (
    <Root>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Title id={id}>{title}</Title>
      {text && <Text>{text}</Text>}
    </Root>
  );
}
