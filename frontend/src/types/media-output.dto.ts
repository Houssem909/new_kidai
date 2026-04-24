export interface MediaPageDto {
  pageNumber: number;
  imageUrl: string;
  text: string;
}

export interface MediaOutputDto {
  type: 'tale' | 'comic' | 'lesson';
  title: string;
  subject: string;
  pages?: MediaPageDto[];
  // You can add comic panels or lesson images later
}
