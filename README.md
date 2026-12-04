# Tus entrevistas, en datos

Has hecho entrevistas con usuarios y tienes páginas de notas. Pasas las entrevistas a tu asistente y te devuelve los
**temas agrupados con sus números**: en cuántas entrevistas sale cada uno («3 de 5»), el porcentaje, cuántas veces
se menciona y cómo cambia según el perfil. Cada tema, con sus citas tal cual. Y una tabla con todas las citas, para
que cualquiera pueda comprobar cada número.

Es el **día 12 del calendario de adviento de [Cardan School](https://www.cardanschool.com/adviento?utm_source=tus-entrevistas&utm_medium=readme&utm_campaign=adviento-2026)**.

## Cómo se usa

Pega esto en tu asistente (Claude, ChatGPT, Claude Code, Codex…):

> Saca los datos de mis entrevistas siguiendo github.com/CardanSchool/tus-entrevistas

Te pide las entrevistas (pegadas, en archivos o en una carpeta) y el perfil de cada una. Antes de contar, te enseña
los temas para que los ajustes. No se inventa nada: los números se cuentan en la tabla de citas, y lo que sale en
una sola entrevista va aparte, como caso aislado.

Para ver cómo queda, mira el [informe de ejemplo](ejemplo/informe.md) (ficticio), que sale de [estas cinco
entrevistas](ejemplo/entrevistas.md) y de [su tabla de citas](ejemplo/citas.csv).

## Qué hay

| Archivo | Qué es |
|---|---|
| `AGENTS.md` | Las instrucciones que sigue tu asistente |
| `plantilla/informe.md` | Los apartados del informe, en su orden |
| `plantilla/citas.csv` | Las columnas de la tabla de citas |
| `ejemplo/` | Cinco entrevistas inventadas, su tabla de citas y su informe |
| `test/` | Los tests: `npm test`, sin dependencias (Node 18 o superior) |

## Tus datos

Lo que pegas pasa por la conversación con tu asistente y lleva lo que dijeron otras personas: mira si tu empresa lo
permite y quita nombres y datos que identifiquen a alguien antes de pegarlo. En el informe, cada entrevista es E1,
E2…, sin nombres.

## Mejóralo tú

Es de código abierto. Pega en tu asistente «Quiero proponer una mejora a Tus entrevistas» y te ayuda a preparar el
*pull request* paso a paso, sin enviar nada sin tu OK. Ideas: un gráfico de los temas, comparar dos rondas de
entrevistas, una versión en inglés. Lo que se acepta, en [`CONTRIBUTING.md`](CONTRIBUTING.md).

Licencia MIT.
