# Proponer una mejora

Tu mapa de afinidad es de código abierto y se puede mejorar con un *pull request*. Si no lo has hecho nunca, pega en tu
asistente «Quiero proponer una mejora a Tu mapa de afinidad»: `AGENTS.md` le dice cómo prepararlo contigo, paso a paso,
sin enviar nada sin tu OK.

## Qué se acepta

- **Arreglos:** un caso en el que el asistente se pierde, se inventa algo o se salta un paso. Cuenta cómo pasó.
- **Plantillas:** apartados que faltan, otros tipos de análisis (por segmento, por ronda), otros idiomas.
- **Textos más claros** en `AGENTS.md`, en las plantillas o en el README.

## Qué no

- Cambios que quiten las reglas de `AGENTS.md`: nada que no salga de las entrevistas, cada número
  con su lista de entrevistas, ningún nombre.
- Datos reales en el ejemplo: ni entrevistas, ni empresas, ni personas de verdad.
- Dependencias en los tests.

## Cómo

1. Una copia del repo en tu cuenta (*fork*) y una rama con un nombre que diga el cambio.
2. El cambio y, antes de enviarlo, `npm test` (sin dependencias, Node 18 o superior).
3. El *pull request*, con qué cambia y por qué.

Los revisa Cardan School. Un fallo de seguridad no va en un *pull request* ni en un issue: mira `SECURITY.md`.
