import { Page } from '@playwright/test';

/**
 * Wait for network to be idle (useful after navigation)
 */
export async function waitForNetworkIdle(page: Page, timeout = 5000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * Generate a random string (useful for dynamic test data)
 */
export function randomString(length = 8): string {
  return Math.random().toString(36).substring(2, 2 + length);
}

/**
 * Format price string to number
 * e.g. "$29.99" => 29.99
 */
export function parsePrice(priceText: string): number {
  return parseFloat(priceText.replace('$', ''));
}

/**
 * Check if array is sorted ascending
 */
export function isSortedAscending(arr: string[]): boolean {
  return arr.every((val, i) => i === 0 || val >= arr[i - 1]);
}

/**
 * Check if array is sorted descending
 */
export function isSortedDescending(arr: string[]): boolean {
  return arr.every((val, i) => i === 0 || val <= arr[i - 1]);
}

/**
 * Check if number array is sorted ascending
 */
export function isNumberSortedAscending(arr: number[]): boolean {
  return arr.every((val, i) => i === 0 || val >= arr[i - 1]);
}

/**
 * Check if number array is sorted descending
 */
export function isNumberSortedDescending(arr: number[]): boolean {
  return arr.every((val, i) => i === 0 || val <= arr[i - 1]);
}
