// Kütüb-i Sitte + El-Muvattâ - Hadis veri yükleyici
// Async JSON asset loading — büyük veriler runtime'da yüklenir

export {
    getAllHadithBooks, getAllHadithBooksAsync, getHadithBook, getHadithBookAsync,
    getHadithBookIds, getHadithsBySection, getLoadedBookCount, getTotalHadithCount,
    isHadithLoaded, preloadAllHadith, registerHadithBook, searchAllBooks, searchInBook,
    type HadithBookData, type HadithEntry
} from './hadithMeta';

