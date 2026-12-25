import styled from 'styled-components';
import { Container, Reveal, Section, SectionHeading } from '@/shared/components';
import { useInView } from '@/shared/hooks/useInView';
import { media } from '@/theme';
import { howItWorksContent } from '../data/content';

const Steps = styled.ol`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing(8)};
  margin: 0;
  padding: 0;
  list-style: none;

  ${media('md')} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

/* The line to the next step draws itself: downwards on phones, across from tablet width. */
const Step = styled.li<{ $shown: boolean; $index: number }>`
  position: relative;
  text-align: center;

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    top: calc(100% + 4px);
    left: calc(50% - 1px);
    width: 2px;
    height: 24px;
    background: ${({ theme }) => theme.colors.accent};
    transform: scale(${({ $shown }) => ($shown ? 1 : 0)});
    transform-origin: top left;
    transition: transform 500ms ease ${({ $index }) => 300 + $index * 300}ms;
  }

  ${media('md')} {
    &:not(:last-child)::after {
      top: 27px;
      left: calc(50% + 40px);
      width: calc(100% - 48px);
      height: 2px;
    }
  }
`;

const StepNumber = styled.span`
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin: 0 auto ${({ theme }) => theme.spacing(4)};
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.onAccent};
  box-shadow: ${({ theme }) => theme.glow};
  font-size: 1.25rem;
  font-weight: 700;
`;

const Title = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  font-size: 1.25rem;
`;

const Text = styled.p`
  max-width: 30ch;
  margin-inline: auto;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export function HowItWorks() {
  const { eyebrow, title, steps } = howItWorksContent;
  const { ref, inView } = useInView<HTMLOListElement>();

  return (
    <Section id="how-it-works" aria-labelledby="how-it-works-title">
      <Container>
        <Reveal>
          <SectionHeading id="how-it-works-title" eyebrow={eyebrow} title={title} />
        </Reveal>
        <Steps ref={ref}>
          {steps.map((step, index) => (
            <Step key={step.title} $shown={inView} $index={index}>
              <Reveal delay={index * 300}>
                <StepNumber aria-hidden>{index + 1}</StepNumber>
                <Title>{step.title}</Title>
                <Text>{step.text}</Text>
              </Reveal>
            </Step>
          ))}
        </Steps>
      </Container>
    </Section>
  );
}
