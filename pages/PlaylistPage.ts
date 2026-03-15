import { Page, Locator } from "@playwright/test";

export class PlaylistPage {
  readonly page: Page;
  readonly searchField: Locator;
  readonly tracklistContainer: Locator;
  readonly playlistContainer: Locator;
  readonly playlistDuration: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchField = page.getByRole("textbox", { name: "Search" });
    this.tracklistContainer = page.locator("#tracklist");
    this.playlistContainer = page.locator("#playlist");
    this.playlistDuration = page.locator("#playlist-duration");
  }

  async navigateTo() {
    await this.page.goto("/");
  }

  async searchFor(query: string) {
    await this.searchField.fill(query);
  }

  getTrackInPlaylist(trackName: string): Locator {
    return this.playlistContainer.filter({ hasText: trackName });
  }

  getTrackRowInTracklist(trackName: string): Locator {
    return this.tracklistContainer
      .locator(".MuiGrid-container")
      .filter({ hasText: trackName });
  }

  async addTrackByButton(trackName: string) {
    const trackRow = this.getTrackRowInTracklist(trackName);
    await trackRow.getByRole("button", { name: "+" }).click();
  }

  async getTrackTime(trackName: string) {
    const trackRow = this.getTrackRowInTracklist(trackName);
    return await trackRow.locator(".MuiGrid-grid-xs-2").innerText();
  }
}
