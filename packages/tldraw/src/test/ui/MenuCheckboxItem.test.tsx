import { act, fireEvent, render, screen } from '@testing-library/react'
import { DropdownMenu as _DropdownMenu } from 'radix-ui'
import { vi } from 'vitest'
import { defaultUiAssetUrls } from '../../lib/ui/assetUrls'
import { TldrawUiMenuCheckboxItem } from '../../lib/ui/components/primitives/menus/TldrawUiMenuCheckboxItem'
import { TldrawUiMenuContextProvider } from '../../lib/ui/components/primitives/menus/TldrawUiMenuContext'
import { TldrawUiTooltipProvider } from '../../lib/ui/components/primitives/TldrawUiTooltip'
import { AssetUrlsProvider } from '../../lib/ui/context/asset-urls'
import { DEFAULT_TRANSLATION } from '../../lib/ui/hooks/useTranslation/defaultTranslation'
import { TldrawUiTranslationProvider } from '../../lib/ui/hooks/useTranslation/useTranslation'

vi.useFakeTimers()

const PREFERENCE_DESCRIPTIONS = {
	'action.toggle-snap-mode.description':
		'Snap shapes to nearby geometry while drawing, moving, and resizing.',
	'action.toggle-tool-lock.description': 'Keep the current tool selected after you create a shape.',
	'action.toggle-grid.description': 'Show a grid behind the canvas content.',
	'action.toggle-wrap-mode.description':
		'Select shapes only when the selection box fully encloses them.',
	'action.toggle-focus-mode.description': 'Hide editor controls so the canvas stays in focus.',
	'action.toggle-edge-scrolling.description':
		'Pan the canvas automatically when dragging near the viewport edge.',
	'action.toggle-dynamic-size-mode.description':
		'Create and resize shapes with screen-consistent stroke and font sizes.',
	'action.toggle-paste-at-cursor.description':
		'Paste copied content at the cursor instead of the viewport center.',
	'action.toggle-debug-mode.description':
		'Show development diagnostics on the canvas and in the editor UI.',
} as const

it('defines descriptions for preference checkbox actions', () => {
	for (const [key, description] of Object.entries(PREFERENCE_DESCRIPTIONS)) {
		expect(DEFAULT_TRANSLATION[key as keyof typeof DEFAULT_TRANSLATION]).toBe(description)
	}
})

it('uses checkbox descriptions for tooltips and assistive text', () => {
	const descriptionKey = 'action.toggle-wrap-mode.description'

	render(
		<AssetUrlsProvider assetUrls={defaultUiAssetUrls}>
			<TldrawUiTranslationProvider locale="en">
				<TldrawUiTooltipProvider>
					<_DropdownMenu.Root open>
						<_DropdownMenu.Trigger>Open</_DropdownMenu.Trigger>
						<_DropdownMenu.Content>
							<TldrawUiMenuContextProvider type="menu" sourceId="main-menu">
								<TldrawUiMenuCheckboxItem
									id="toggle-wrap-mode"
									label={{
										default: 'action.toggle-wrap-mode',
										menu: 'action.toggle-wrap-mode.menu',
									}}
									description={descriptionKey}
									onSelect={() => {}}
								/>
							</TldrawUiMenuContextProvider>
						</_DropdownMenu.Content>
					</_DropdownMenu.Root>
				</TldrawUiTooltipProvider>
			</TldrawUiTranslationProvider>
		</AssetUrlsProvider>
	)

	const item = screen.getByText('action.toggle-wrap-mode.menu').closest('[role="menuitemcheckbox"]')

	expect(item).not.toBeNull()
	if (!item) throw new Error('Expected the checkbox menu item to render')
	expect(item.textContent).toContain('action.toggle-wrap-mode.menu')
	expect(item.getAttribute('aria-description')).toBe(descriptionKey)
	expect(item.getAttribute('title')).toBeNull()

	fireEvent.mouseEnter(item)

	act(() => {
		vi.advanceTimersByTime(700)
	})

	expect(screen.getAllByText(descriptionKey).length).toBeGreaterThan(0)
})
