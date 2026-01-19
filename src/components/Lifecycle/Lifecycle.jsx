import { Component } from "react";

export default class Lifecycle extends Component {
  // ini membuat state dan props
  constructor(props) {
    super(props);
    console.log("1. Constructor: Komponen dibuat");
    this.state = {
      count: 0,
    };
  }
  //   ini untuk merendet
  componentDidMount() {
    console.log("componentDidMount: Komponen sudah dirender ke DOM");

    // Perubahan pada DOM: mengubah teks button , warna teks dan background
    // button setelah komponen di mount

    document.getElementById("btn").textContent = "Klik untuk tambah";
    document.getElementById("btn").style.backgroundColor = "#3674B5";
    document.getElementById("btn").style.color = "#fff";

    this.interval = setInterval(() => {
      console.log("Count sekarang", this.state.count);
    }, 1000);
  }

  componentDidUpdate(prevProps, prevState) {
    console.log(
      "3. componenDidUpdate: Komponen diperbarui",
      prevState.count,
      "->",
      this.state.count
    );
  }

  componentWillUnmount() {
    console.log("4. componenWillUnmount: Komponen akan dihapus");
    clearInterval(this, this.interval);
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <h2>React Lifecycle</h2>
        <p>Count: {this.state.count}</p>
        <button id="btn" onClick={this.increment}>
          Tambah
        </button>
      </div>
    );
  }
}
