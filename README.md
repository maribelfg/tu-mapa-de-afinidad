# Tu mapa de afinidad

Has hecho entrevistas con usuarios y tienes páginas de notas. Pasas las entrevistas a tu asistente y te devuelve los
**temas agrupados**, cada uno en una frase con su número: «3 de 5 tienen errores al pagar». Al lado, en qué
entrevistas sale, y debajo, una cita de cada una, tal cual, para que puedas comprobarlo.

Es un **mapa de afinidad** (*affinity map*): lo de agrupar pósits en la pared después de unas entrevistas,
hecho por tu asistente.

Es el **día 12 del calendario de adviento de [Cardan School](https://www.cardanschool.com/adviento?utm_source=tu-mapa-de-afinidad&utm_medium=readme&utm_campaign=adviento-2026)**.

## Cómo se usa

Pega esto en tu asistente (Claude, ChatGPT, Claude Code, Codex…):

> Haz el mapa de afinidad de mis entrevistas siguiendo github.com/CardanSchool/tu-mapa-de-afinidad

Te pide las entrevistas (pegadas, en archivos o en una carpeta). Antes del informe, te enseña los temas para que los
ajustes. No se inventa nada: cada número es la lista de entrevistas en las que sale el tema, y lo que sale en una
sola entrevista va aparte, como caso aislado.

Para ver cómo queda, mira el [informe de ejemplo](ejemplo/informe.md) (ficticio), que sale de [estas cinco
entrevistas](ejemplo/entrevistas.md).

## Qué hay

| Archivo | Qué es |
|---|---|
| `AGENTS.md` | Las instrucciones que sigue tu asistente |
| `plantilla/informe.md` | Los apartados del informe, en su orden |
| `ejemplo/` | Cinco entrevistas inventadas y su informe |
| `test/` | Los tests: `npm test`, sin dependencias (Node 18 o superior) |

## Tus datos

Lo que pegas pasa por la conversación con tu asistente y lleva lo que dijeron otras personas: mira si tu empresa lo
permite y quita nombres y datos que identifiquen a alguien antes de pegarlo. En el informe, cada entrevista es E1,
E2…, sin nombres.

## Mejóralo tú

Es de código abierto. Pega en tu asistente «Quiero proponer una mejora a Tu mapa de afinidad» y te ayuda a preparar el
*pull request* paso a paso, sin enviar nada sin tu OK. Ideas: un gráfico de los temas, el reparto por perfil,
comparar dos rondas de entrevistas, una versión en inglés. Lo que se acepta, en [`CONTRIBUTING.md`](CONTRIBUTING.md).

Licencia MIT.
