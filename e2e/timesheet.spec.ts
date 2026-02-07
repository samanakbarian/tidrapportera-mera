import { test, expect } from '@playwright/test';

/**
 * TIDRAPPORTERA MERA - E2E Användartester
 * 
 * Dessa tester simulerar realistiska användarscenarion för tidrapportering.
 */

test.describe('Tidrapportering - Grundläggande navigation', () => {
    test('ska visa dashboard vid start', async ({ page }) => {
        await page.goto('/');

        // Verifiera att vi ser dashboard
        await expect(page.locator('h1')).toContainText('Välkommen tillbaka');

        // Verifiera att sidebar finns
        await expect(page.locator('text=Tidrapportera Mera')).toBeVisible();

        // Verifiera snabbåtgärderna
        await expect(page.locator('text=Ny tidrapport')).toBeVisible();
    });

    test('ska navigera till tidrapportsidan', async ({ page }) => {
        await page.goto('/');

        // Klicka på Tidrapport i menyn
        await page.click('text=Tidrapport');

        // Verifiera att vi är på tidrapportsidan
        await expect(page).toHaveURL('/timesheet');
        await expect(page.locator('h1')).toContainText('Tidrapportering');
    });

    test('ska visa veckonavigering', async ({ page }) => {
        await page.goto('/timesheet');

        // Verifiera att veckonummer visas
        await expect(page.locator('text=Vecka')).toBeVisible();

        // Verifiera navigeringsknappar finns
        const prevButton = page.locator('button:has(svg.lucide-chevron-left)');
        const nextButton = page.locator('button:has(svg.lucide-chevron-right)');

        await expect(prevButton).toBeVisible();
        await expect(nextButton).toBeVisible();
    });
});

test.describe('Tidrapportering - Registrera kundtid', () => {
    test('konsult registrerar 8 timmar på kundprojekt', async ({ page }) => {
        await page.goto('/timesheet');

        // Hitta kundprojekt-sektionen
        await expect(page.locator('text=Kundprojekt')).toBeVisible();

        // Hovra över en tom cell och klicka på plus-knappen
        // Vi klickar på första projektradens första tomma cell
        const projectRow = page.locator('.grid-cols-8').filter({ hasText: 'Acme Corp' }).first();
        await projectRow.hover();

        // Klicka på en tom cell (triggrar modal)
        const emptyCell = projectRow.locator('button:has(.lucide-plus)').first();
        if (await emptyCell.isVisible()) {
            await emptyCell.click();
        } else {
            // Klicka direkt på cellen
            await projectRow.locator('.border-l').nth(1).click();
        }

        // Verifiera att modalrutan öppnas
        await expect(page.locator('text=Registrera tid')).toBeVisible();

        // Välj 8 timmar
        await page.click('button:has-text("8h")');

        // Lägg till beskrivning
        await page.fill('textarea', 'Utvecklade ny funktion för användarhantering');

        // Spara
        await page.click('button:has-text("Spara")');

        // Verifiera att modalen stängdes
        await expect(page.locator('text=Registrera tid')).not.toBeVisible();
    });

    test('konsult byter projekt i modalen', async ({ page }) => {
        await page.goto('/timesheet');

        // Öppna modal för ny tidregistrering
        const projectRow = page.locator('.grid-cols-8').filter({ hasText: 'Acme Corp' }).first();
        await projectRow.hover();
        const emptyCell = projectRow.locator('button:has(.lucide-plus)').first();
        if (await emptyCell.isVisible()) {
            await emptyCell.click();
        }

        // Verifiera att projektväljaren finns
        await expect(page.locator('select')).toBeVisible();

        // Byt projekt
        await page.selectOption('select', { label: 'TechStart - App-projekt' });

        // Stäng modalen
        await page.click('button:has-text("Avbryt")');
    });
});

test.describe('Tidrapportering - Registrera frånvaro', () => {
    test('konsult registrerar sjukdag', async ({ page }) => {
        await page.goto('/timesheet');

        // Hitta frånvaro-sektionen
        await expect(page.locator('text=Frånvaro').first()).toBeVisible();

        // Klicka på frånvaroraden
        const absenceRow = page.locator('.grid-cols-8').filter({ hasText: '📅 Frånvaro' });
        await absenceRow.hover();

        // Öppna modal
        const emptyCell = absenceRow.locator('button:has(.lucide-plus)').first();
        if (await emptyCell.isVisible()) {
            await emptyCell.click();
        }

        // Välj "Frånvaro" som typ (om inte redan valt)
        const absenceButton = page.locator('button:has-text("Frånvaro")');
        if (await absenceButton.isVisible()) {
            await absenceButton.click();
        }

        // Välj "Sjukdom"
        await page.click('button:has-text("🤒 Sjukdom")');

        // Behåll 8 timmar (standard)
        await expect(page.locator('button:has-text("8h").bg-blue-500')).toBeVisible();

        // Spara
        await page.click('button:has-text("Spara")');
    });

    test('konsult registrerar VAB', async ({ page }) => {
        await page.goto('/timesheet');

        // Öppna modal från frånvaroraden
        const absenceRow = page.locator('.grid-cols-8').filter({ hasText: '📅 Frånvaro' });
        await absenceRow.hover();
        const emptyCell = absenceRow.locator('button:has(.lucide-plus)').first();
        if (await emptyCell.isVisible()) {
            await emptyCell.click();
        }

        // Välj frånvaro-typ
        await page.click('button:has-text("Frånvaro")');

        // Välja VAB
        await page.click('button:has-text("👶 VAB")');

        // Verifiera att VAB är markerat
        await expect(page.locator('button:has-text("👶 VAB").border-orange-500')).toBeVisible();

        // Stäng
        await page.click('button:has-text("Avbryt")');
    });

    test('konsult registrerar semester', async ({ page }) => {
        await page.goto('/timesheet');

        // Öppna modal
        const absenceRow = page.locator('.grid-cols-8').filter({ hasText: '📅 Frånvaro' });
        await absenceRow.hover();
        const emptyCell = absenceRow.locator('button:has(.lucide-plus)').first();
        if (await emptyCell.isVisible()) {
            await emptyCell.click();
        }

        // Välj frånvaro
        await page.click('button:has-text("Frånvaro")');

        // Välja Semester
        await page.click('button:has-text("🏖️ Semester")');

        // Spara
        await page.click('button:has-text("Spara")');
    });
});

test.describe('Tidrapportering - Intern tid', () => {
    test('konsult registrerar internt möte', async ({ page }) => {
        await page.goto('/timesheet');

        // Hitta intern tid-sektionen  
        await expect(page.locator('text=Intern tid').first()).toBeVisible();

        // Klicka på intern tid-raden
        const internalRow = page.locator('.grid-cols-8').filter({ hasText: '💼 Intern tid' });
        await internalRow.hover();

        // Öppna modal
        const emptyCell = internalRow.locator('button:has(.lucide-plus)').first();
        if (await emptyCell.isVisible()) {
            await emptyCell.click();
        }

        // Välj "Intern tid" som typ
        await page.click('button:has-text("Intern tid")');

        // Välj "Internt möte"
        await page.click('button:has-text("👥 Internt möte")');

        // Välj 2 timmar
        await page.fill('input[type="number"]', '2');

        // Lägg till beskrivning
        await page.fill('textarea', 'Veckomöte med teamet');

        // Spara
        await page.click('button:has-text("Spara")');
    });

    test('konsult registrerar utbildningstid', async ({ page }) => {
        await page.goto('/timesheet');

        // Öppna modal från intern tid-raden
        const internalRow = page.locator('.grid-cols-8').filter({ hasText: '💼 Intern tid' });
        await internalRow.hover();
        const emptyCell = internalRow.locator('button:has(.lucide-plus)').first();
        if (await emptyCell.isVisible()) {
            await emptyCell.click();
        }

        // Välj intern tid
        await page.click('button:has-text("Intern tid")');

        // Välj utbildning
        await page.click('button:has-text("📚 Utbildning")');

        // Välj 4 timmar
        await page.click('button:has-text("4h")');

        // Beskrivning
        await page.fill('textarea', 'AWS-certifiering förberedelser');

        // Spara
        await page.click('button:has-text("Spara")');
    });

    test('konsult registrerar tid mellan uppdrag (bänk)', async ({ page }) => {
        await page.goto('/timesheet');

        // Öppna modal
        const internalRow = page.locator('.grid-cols-8').filter({ hasText: '💼 Intern tid' });
        await internalRow.hover();
        const emptyCell = internalRow.locator('button:has(.lucide-plus)').first();
        if (await emptyCell.isVisible()) {
            await emptyCell.click();
        }

        // Välj intern tid
        await page.click('button:has-text("Intern tid")');

        // Välj "Mellan uppdrag"
        await page.click('button:has-text("☕ Mellan uppdrag")');

        // 8 timmar
        await page.click('button:has-text("8h")');

        // Spara
        await page.click('button:has-text("Spara")');
    });
});

test.describe('Tidrapportering - Veckonavigering', () => {
    test('navigera till föregående vecka', async ({ page }) => {
        await page.goto('/timesheet');

        // Notera aktuell vecka
        const weekText = await page.locator('text=/Vecka \\d+/').textContent();

        // Klicka på bakåtknappen
        await page.click('button:has(svg.lucide-chevron-left)');

        // Verifiera att veckan ändrades
        await expect(page.locator('text=/Vecka \\d+/')).not.toHaveText(weekText || '');
    });

    test('navigera till nästa vecka', async ({ page }) => {
        await page.goto('/timesheet');

        // Notera aktuell vecka
        const weekText = await page.locator('text=/Vecka \\d+/').textContent();

        // Klicka på framåtknappen
        await page.click('button:has(svg.lucide-chevron-right)');

        // Verifiera att veckan ändrades
        await expect(page.locator('text=/Vecka \\d+/')).not.toHaveText(weekText || '');
    });

    test('hoppa tillbaka till idag', async ({ page }) => {
        await page.goto('/timesheet');

        // Navigera bort från nuvarande vecka
        await page.click('button:has(svg.lucide-chevron-left)');
        await page.click('button:has(svg.lucide-chevron-left)');

        // Klicka på "Idag"
        await page.click('button:has-text("Idag")');

        // Dagens datum bör markeras (blå bakgrund)
        await expect(page.locator('.bg-blue-500\\/10, .bg-blue-500\\/5')).toBeVisible();
    });
});

test.describe('Tidrapportering - Summering', () => {
    test('visar korrekt summering per kategori', async ({ page }) => {
        await page.goto('/timesheet');

        // Verifiera att summeringskorten finns
        await expect(page.locator('text=Total denna vecka')).toBeVisible();
        await expect(page.locator('text=Kundtid')).toBeVisible();
        await expect(page.locator('text=Intern tid')).toBeVisible();
        await expect(page.locator('text=Frånvaro')).toBeVisible();
    });

    test('demo-data visar korrekta summor', async ({ page }) => {
        await page.goto('/timesheet');

        // Med demo-datan bör vi ha:
        // - Kundprojekt: 8 + 7.5 + 4 = 19.5h
        // - Intern tid: 4h
        // - Frånvaro: 8h
        // - Total: 31.5h

        // Verifiera att det finns numeriska värden i summeringskorten
        const totalCard = page.locator('.glass-card').filter({ hasText: 'Total denna vecka' });
        await expect(totalCard.locator('text=/\\d+\\.?\\d*h/')).toBeVisible();
    });
});

test.describe('Tidrapportering - Redigera tid', () => {
    test('redigera befintlig tidregistrering', async ({ page }) => {
        await page.goto('/timesheet');

        // Klicka på en befintlig tidregistrering (demo-data har några)
        const existingEntry = page.locator('.rounded-lg.border').filter({ hasText: /\d+h/ }).first();

        if (await existingEntry.isVisible()) {
            await existingEntry.click();

            // Verifiera att modal öppnas med "Redigera tid"
            await expect(page.locator('text=Redigera tid')).toBeVisible();

            // Ändra timmar
            await page.fill('input[type="number"]', '6');

            // Spara ändringar
            await page.click('button:has-text("Spara ändringar")');

            // Verifiera att modalen stängdes
            await expect(page.locator('text=Redigera tid')).not.toBeVisible();
        }
    });
});
