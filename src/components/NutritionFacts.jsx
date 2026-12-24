import React from 'react';

const labels = {
  en: { title: 'Nutrition information (per 100 g)', energy: 'Energy', fat: 'Fat', saturates: 'of which saturates', carbohydrate: 'Carbohydrate', sugars: 'of which sugars', protein: 'Protein', salt: 'Salt' },
  es: { title: 'Información nutricional (por 100 g)', energy: 'Valor energético', fat: 'Grasas', saturates: 'de las cuales saturadas', carbohydrate: 'Hidratos de carbono', sugars: 'de los cuales azúcares', protein: 'Proteínas', salt: 'Sal' },
  ca: { title: 'Informació nutricional (per 100 g)', energy: 'Valor energètic', fat: 'Greixos', saturates: 'dels quals saturats', carbohydrate: 'Hidrats de carboni', sugars: 'dels quals sucres', protein: 'Proteïnes', salt: 'Sal' },
};

// Renders nothing for flavours without nutrition data, so it can be added to any flavour.
export default function NutritionFacts({ nutrition, lang, className = '', titleClassName = '' }) {
  if (!nutrition) return null;
  const l = lang === 'cat' ? 'ca' : (labels[lang] ? lang : 'en');
  const text = labels[l];
  const grams = (value) => `${value.toLocaleString(l === 'en' ? 'en-GB' : 'es-ES', { minimumFractionDigits: 1 })} g`;
  const rows = [
    [text.energy, `${nutrition.energyKJ} kJ / ${nutrition.energyKcal} kcal`],
    [text.fat, grams(nutrition.fat)],
    [text.saturates, grams(nutrition.saturates), true],
    [text.carbohydrate, grams(nutrition.carbohydrate)],
    [text.sugars, grams(nutrition.sugars), true],
    [text.protein, grams(nutrition.protein)],
    [text.salt, grams(nutrition.salt)],
  ];
  return (
    <div className={className}>
      <h4 className={`font-bold uppercase tracking-widest mb-1.5 ${titleClassName}`}>{text.title}</h4>
      <table className="w-full">
        <tbody>
          {rows.map(([label, value, indented]) => (
            <tr key={label} className="border-b border-current/10 last:border-0">
              <th scope="row" className={`py-0.5 text-left font-normal ${indented ? 'pl-3 opacity-80' : ''}`}>{label}</th>
              <td className="py-0.5 text-right font-semibold whitespace-nowrap">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
