import { fetchPlayer } from '@/lib/api';
import { generateDecksWithGemini } from '@/lib/gemini-deck-generator';

export async function POST(request: Request) {
  try {
    const { tag, deckIndices } = await request.json();

    if (!tag || !Array.isArray(deckIndices)) {
      return Response.json(
        { error: 'Missing tag or deckIndices' },
        { status: 400 }
      );
    }

    // Buscar dados do jogador
    const player = await fetchPlayer(tag);

    // Gerar novos decks com variação
    const allDecks = await generateDecksWithGemini(
      player.cards,
      player.name,
      player.trophies,
      { variationSeed: Math.random() } // Passar seed aleatório para variação
    );

    // Retornar apenas os decks selecionados
    const regeneratedDecks = deckIndices.map((index: number) => allDecks[index]);

    return Response.json(
      {
        success: true,
        decks: regeneratedDecks,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error in regenerate decks API:', error);
    return Response.json(
      {
        error: error instanceof Error ? error.message : 'Failed to regenerate decks',
      },
      { status: 500 }
    );
  }
}
