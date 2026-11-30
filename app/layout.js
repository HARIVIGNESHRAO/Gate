import './styles.css';

export const metadata = {
  title: 'GATE Workbench | GATE CSE Preparation',
  description: 'Find GATE CSE textbook exercises, previous-year questions and mock tests. Track your subject revision in one place.',
};

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
