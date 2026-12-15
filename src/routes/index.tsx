import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Hidrabene | Protetor Solar Facial FPS 70' },
      {
        name: 'description',
        content: 'Demonstração independente da página do Protetor Solar Facial Hidrabene FPS 70.',
      },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  return (
    <iframe
      title="Hidrabene — página de produto"
      src="/hidrabene-reference/index.html".replace('', '')
      style={{
        display: 'block',
        width: '100%',
        height: '100dvh',
        minHeight: '100vh',
        border: 0,
        background: '#fff',
      }}
    />
  );
}
