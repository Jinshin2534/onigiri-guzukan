export const CATEGORIES = [
  { id: 'fish', label: '魚', color: '#5b9bd5' },
  { id: 'meat', label: '肉', color: '#c0504d' },
  { id: 'egg', label: '卵', color: '#e8b64c' },
  { id: 'veg', label: '野菜', color: '#7ba05b' },
  { id: 'pickle', label: '漬物', color: '#b06a9c' },
  { id: 'seaweed', label: '海藻', color: '#3f6f6b' },
  { id: 'bean', label: '豆・大豆製品', color: '#a98a5c' },
  { id: 'other', label: 'その他', color: '#8b8175' },
];

export const SCENES = [
  { id: 'breakfast', label: '朝食' },
  { id: 'bento', label: 'お弁当' },
  { id: 'midnight', label: '夜食' },
  { id: 'outing', label: '行楽' },
  { id: 'drink', label: '夜のお供' },
];

export const TASTES = [
  { id: 'salty', label: 'しょっぱい' },
  { id: 'umami', label: 'うま味' },
  { id: 'sweet-salty', label: '甘辛' },
  { id: 'sour', label: '酸っぱい' },
  { id: 'spicy', label: '辛い' },
  { id: 'light', label: 'さっぱり' },
  { id: 'rich', label: 'こってり' },
];

export const EFFORTS = [
  { id: 'instant', label: '買うだけ' },
  { id: 'easy', label: '5分' },
  { id: 'cook', label: '要調理' },
];

export function labelOf(list, id) {
  const found = list.find((x) => x.id === id);
  return found ? found.label : id;
}

export function categoryColor(id) {
  const found = CATEGORIES.find((x) => x.id === id);
  return found ? found.color : '#cccccc';
}
