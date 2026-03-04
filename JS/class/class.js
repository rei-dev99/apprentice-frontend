class Playlist{
  constructor(title){
    this.title = title
    this.songs = []
  }

  addSong(songTitle){
    this.songs.push(songTitle)
  }

  removeSong(songTitle){
    this.songs = this.songs.filter(
      song => song !== songTitle
    );
  }

  play() {
    if (this.songs.length === 0) {
      return "再生する曲がありません";
    }

    const first = this.songs.shift();
    return `再生中: ${first}`;
  }
}

let myPlaylist = new Playlist('お気に入りリスト');
myPlaylist.addSong('Lemon');
myPlaylist.addSong('花束');
console.log(myPlaylist.play()); // 再生中: Lemon
myPlaylist.removeSong('Lemon');
console.log(myPlaylist.play()); // 再生中：花束
