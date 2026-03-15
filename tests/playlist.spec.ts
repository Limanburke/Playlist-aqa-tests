import { test, expect } from "@playwright/test";
import { PlaylistPage } from "../pages/PlaylistPage";
import { convertTimetoSeconds } from "../utils/helper";

test.describe("Playlist app core features", () => {
  let playlistPage: PlaylistPage;

  test.beforeEach(async ({ page }) => {
    playlistPage = new PlaylistPage(page);
    await playlistPage.navigateTo();
  });

  test("Search Functionality", async () => {
    const visibleTracks =
      playlistPage.tracklistContainer.locator(".MuiGrid-container");

    await test.step("1: Search for an existing track", async () => {
      const searchQuery = "Summer Breeze";
      const track = playlistPage.getTrackRowInTracklist(searchQuery);

      await playlistPage.searchFor(searchQuery);
      await expect(visibleTracks).toHaveCount(1);
      await expect(visibleTracks.first()).toContainText(searchQuery);
      await expect(track).toBeVisible();
    });

    await test.step("2: Search for a non-existent track", async () => {
      const searchQuery = "Notrack";

      await playlistPage.searchFor(searchQuery);
      await expect(visibleTracks).toHaveCount(0);
    });

    await test.step("3: Clear search displays all tracks", async () => {
      await playlistPage.searchFor("");
      await expect(visibleTracks).toHaveCount(5);
    });

    await test.step("4: Display tracks containing searched symbols", async () => {
      const searchQuery = "in";

      await playlistPage.searchFor(searchQuery);

      await expect(visibleTracks).toHaveCount(3);

      const visibleTrackList = await visibleTracks.all();

      for (const track of visibleTrackList) {
        const trackText = await track.innerText();
        expect(trackText.toLocaleLowerCase()).toContain(
          searchQuery.toLocaleLowerCase(),
        );
      }
    });
  });

  test('Add Track Using "+" Button', async () => {
    const trackName = "Autumn Leaves";
    const trackInPlaylist = playlistPage.getTrackInPlaylist(trackName);

    await test.step("1: Add a single track to the playlist", async () => {
      await playlistPage.addTrackByButton(trackName);
      await expect(trackInPlaylist).toBeVisible();
      await expect(trackInPlaylist).toHaveCount(1);
    });

    await test.step("2: Try adding the same track again (prevent duplicates)", async () => {
      await playlistPage.addTrackByButton(trackName);
      await expect(trackInPlaylist).toHaveCount(1);
    });
  });

  test("Verify Total Duration of the Playlist in Seconds", async () => {
    const track1 = "Summer Breeze";
    const track2 = "Autumn Leaves";

    await test.step("1: Add multiple tracks to the playlist", async () => {
      await playlistPage.addTrackByButton(track1);
      await playlistPage.addTrackByButton(track2);
    });

    await test.step("2: Calculate expected total duration", async () => {
      const timeStr1 = await playlistPage.getTrackTime(track1);
      const timeStr2 = await playlistPage.getTrackTime(track2);

      const expectedTotalSeconds =
        convertTimetoSeconds(timeStr1) + convertTimetoSeconds(timeStr2);

      const displayedDurationText =
        await playlistPage.playlistDuration.innerText();
      expect(displayedDurationText).toContain(expectedTotalSeconds.toString());
    });
  });
});
