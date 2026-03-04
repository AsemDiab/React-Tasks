export class Timer {
  private timestamp: number;
  private timer: number | undefined;
  private timeLimit: number;
  freezeTimer: boolean = false;
  private onTimeOut: () => void;
  private setTime: (newTime: string) => void;
  constructor(
    timeLimit: number,
    setTime: (newTime: string) => void,
    timeOut: () => void,
  ) {
    this.timestamp = timeLimit;
    this.timeLimit = timeLimit;
    this.setTime = setTime;

    this.updateTimerContainer();
    this.timer = setInterval(() => {
      this.decrement();
      this.updateTimerContainer();
    }, 1000);
    this.onTimeOut = timeOut;
  }

  updateTimerContainer() {
    this.setTime(
      `${Math.floor(this.timestamp / 60)
        .toString()
        .padStart(
          2,
          "0",
        )}:${(this.timestamp % 60).toString().padStart(2, "0")}`,
    );
  }
  decrement() {
    if (this.freezeTimer) return;
    this.timestamp--;
    if (this.timestamp < 0) {
      this.onTimeOut();
      this.reset();
    }
  }
  reset() {
    this.timestamp = this.timeLimit;
    this.freezeTimer = false;
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.decrement();
      this.updateTimerContainer();
    }, 1000);
    this.updateTimerContainer();
  }

  stopTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
      console.log("Timer stopped");
    }
  }

  restartTimer() {
    this.stopTimer();
    this.timer = setInterval(() => {
      this.decrement();
      this.updateTimerContainer();
    }, 1000);
  }
}
