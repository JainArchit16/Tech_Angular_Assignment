import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class SpeechService {
  speak(text: string) {
    const url =
      'https://api.voicerss.org/?key=' +
      environment.VOICE_RSS_API_KEY +
      '&hl=en-us&src=' +
      encodeURIComponent(text);

    const audio = new Audio(url);
    audio.play();
  }
}