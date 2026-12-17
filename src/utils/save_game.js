
import { migrate_script_save } from './script_migration.js';

const save_key = 'molala_save_v2';
const legacy_save_key = 'molala_save_v1';

const default_save = {
    affection_version: 100,
    current_page: 'title',
    day: 1,
    step: 0,
    messages: [],
    affection: 0,
    is_finished: false,
    message_speed: 'normal'
};

let preview_save = null;
let preview_active = false;

export function is_preview() {
    return preview_active;
}

export function start_preview(data) {
    preview_active = true;
    preview_save = { ...default_save, ...data };
}

export function stop_preview() {
    preview_active = false;
    preview_save = null;
}

export function load_game() {
    if (preview_active) return preview_save;
    try {
        const saved_data = localStorage.getItem(save_key);

        if (!saved_data) {
            return null;
        }

        const parsed_data = JSON.parse(saved_data);

        if (
            !parsed_data ||
            typeof parsed_data !== 'object' ||
            Array.isArray(parsed_data) ||
            !Array.isArray(parsed_data.messages) ||
            !Number.isInteger(parsed_data.step) ||
            parsed_data.step < 0
        ) {
            return null;
        }

        const normalized = {
            ...default_save,
            ...parsed_data,
            affection_version: 100,
            affection: parsed_data.affection_version === 100 ? parsed_data.affection : Math.round(Math.min(42, Math.max(0, Number(parsed_data.affection) || 0)) * 100 / 42),
            day_start_affection: parsed_data.affection_version === 100 ? parsed_data.day_start_affection : Math.round(Math.min(42, Math.max(0, Number(parsed_data.day_start_affection) || 0)) * 100 / 42)
        };
        const migrated = migrate_script_save(normalized);
        if (migrated !== normalized) {
            try {
                if (parsed_data.script_revision === '1.1.2' && !localStorage.getItem(save_key + '_before_script_v113')) {
                    localStorage.setItem(save_key + '_before_script_v113', saved_data);
                }
                if (['1.1', '1.1.1'].includes(parsed_data.script_revision) && !localStorage.getItem(save_key + '_before_script_v112')) {
                    localStorage.setItem(save_key + '_before_script_v112', saved_data);
                }
                if (!localStorage.getItem(save_key + '_before_script_v11')) {
                    localStorage.setItem(save_key + '_before_script_v11', saved_data);
                }
                localStorage.setItem(save_key, JSON.stringify(migrated));
            } catch {
                // A full storage quota must not stop the player from continuing.
            }
        }
        return migrated;
    } catch {
        return null;
    }
}

export function save_game(data) {
    if (preview_active) {
        preview_save = { ...default_save, ...data };
        return true;
    }
    try {
        localStorage.setItem(
            save_key,
            JSON.stringify({
                ...default_save,
                ...data
            })
        );

        return true;
    } catch {
        return false;
    }
}

export function delete_save() {
    if (preview_active) {
        preview_save = null;
        return true;
    }
    try {
        localStorage.removeItem(save_key);
        localStorage.removeItem(save_key + '_before_script_v11');
        localStorage.removeItem(save_key + '_before_script_v112');
        localStorage.removeItem(save_key + '_before_script_v113');
        localStorage.removeItem(legacy_save_key);
        localStorage.removeItem('morara_save_v1');
        return true;
    } catch {
        return false;
    }
}
