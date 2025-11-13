export class Game {
    id : number;
    title : string;
    genre: string;
    releaseDate:Date | null;
    imageUrl : string;
    rating : number;

    constructor(id:number,title:string,genre:string,releaseDate:Date,imageUrl:string,rating:number){
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.releaseDate = releaseDate;
        this.imageUrl = imageUrl;
        this.rating = rating;
    }
}