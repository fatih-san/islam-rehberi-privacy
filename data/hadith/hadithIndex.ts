// Kütüb-i Sitte + El-Muvattâ - Hadis veri yükleyici
// Bu dosyayı import etmek tüm hadis verilerini yükler

import './generated';

export {
    getAllHadithBooks, getHadithBook, getHadithBookIds, getHadithsBySection, getLoadedBookCount, getTotalHadithCount, registerHadithBook, searchAllBooks, searchInBook, type HadithBookData, type HadithEntry
} from './hadithMeta';

