interface CardData {
  icon: string;
  title: string; 
  description: string; 
  buttonText: string; 
}

export interface CategoriesStatisticsBlockProps {
  cards: CardData[]; 
}