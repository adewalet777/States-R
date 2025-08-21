import React, { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "Software Developer",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Developer"
      },
      shows: false,
      timeInterval: 0,
      mountedTime: new Date()
    };
    this.toggleShow = this.toggleShow.bind(this);
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState({
        timeInterval: Math.floor((new Date() - this.state.mountedTime) / 1000)
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleShow() {
    this.setState({ shows: !this.state.shows });
  }

  render() {
    return (
      <div className="App">
        <h1>Person Profile</h1>
        <button onClick={this.toggleShow}>
          {this.state.shows ? "Hide Profile" : "Show Profile"}
        </button>
        {this.state.shows && (
          <div>
            <h2>{this.state.person.fullName}</h2>
            <p>{this.state.person.bio}</p>
            <p>Profession: {this.state.person.profession}</p>
            <img src={this.state.person.imgSrc} alt="Profile" />
          </div>
        )}
        <p>Time since mounted: {this.state.timeInterval} seconds</p>
      </div>
    );
  }
}

export default App;