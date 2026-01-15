

export default class Quiz {
  constructor(name, category, difficulty, amount){
    this.name = name;
    this.category=category;
    this.difficulty=difficulty;
    this.amount=amount;
    this.score = 0;
  }
  

  async getQuiz() {
    let res = await fetch(
      `https://opentdb.com/api.php?amount=${this.amount}&category=${this.category}&difficulty=${this.difficulty}&type=multiple`
    );
    let data = await res.json();
    return data.results;
  }

}
