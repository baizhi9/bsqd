<template>
  <Header />

  <div class="main box_center cf mb50">
    <div class="channelRankingContent cf">
      <div class="wrap_left fl">
        <div class="wrap_bg">
          <!--榜单详情 start-->
          <div class="pad20">
            <div class="book_tit">
              <div class="fl">
                <h3 class="font26 mt5 mb5">推荐榜</h3>
              </div>
              <a class="fr"></a>
            </div>
            <div class="updateTable rankTable">
              <table cellpadding="0" cellspacing="0">
                <thead>
                  <tr>
                    <th class="rank">排名</th>
                    <th class="style">类别</th>
                    <th class="name">书名</th>
                    <th class="author">作者</th>
                    <th class="word">字数</th>
                  </tr>
                </thead>
                <tbody id="bookRankList">
                  <template v-if="loading">
                    <tr>
                      <td colspan="5" style="text-align: center; padding: 20px;">加载中...</td>
                    </tr>
                  </template>
                  <template v-else-if="error">
                    <tr>
                      <td colspan="5" style="text-align: center; padding: 20px; color: #ff4d4f;">{{ error }}</td>
                    </tr>
                  </template>
                  <template v-else-if="books.length === 0">
                    <tr>
                      <td colspan="5" style="text-align: center; padding: 20px;">暂无推荐书籍</td>
                    </tr>
                  </template>
                  <template v-else>
                    <tr v-for="(item, index) in books" :key="index">
                      <td class="rank">
                        <i :class="'num' + (Number(`${index}`) + 1)">{{
                          index + 1
                        }}</i>
                      </td>
                      <td class="style">
                        <a href="javascript:void(0)" @click="bookDetail(item.id)"
                          >[{{ item.categoryName || '未知' }}]</a>
                      </td>
                      <td class="name">
                        <a
                          @click="bookDetail(item.id)"
                          href="javascript:void(0)"
                          >{{ item.bookName || '未知书名' }}</a>
                      </td>
                      <td class="author">
                        <a href="javascript:void(0)">{{ item.authorName || '未知作者' }}</a>
                      </td>
                      <td class="word">{{ wordCountFormat(item.wordCount || 0) }}</td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </div>
          </div>
          <!--榜单详情 end-->
        </div>
      </div>


    </div>
  </div>
  <Footer />
</template>

<script>
import "@/assets/styles/book.css";
import { reactive, toRefs, onMounted } from "vue";
import { useRouter } from "vue-router";
import { listCFRecBooks } from "@/api/book";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
export default {
  name: "recommendRank",
  components: {
    Header,
    Footer,
  },
  setup() {
    const router = useRouter();

    const state = reactive({
      books: [],
      loading: false,
      error: null,
    });
    onMounted(() => {
      loadRecommendBooks();
    });

    const loadRecommendBooks = async () => {
      state.loading = true;
      state.error = null;
      try {
        const { data } = await listCFRecBooks();
        state.books = data || [];
      } catch (err) {
        console.error('加载协同过滤推荐书籍失败:', err);
        state.error = '加载推荐书籍失败，请稍后重试';
        // 使用模拟数据作为后备
        state.books = [
          {
            id: 1,
            bookName: '示例小说1',
            authorName: '作者A',
            categoryName: '玄幻',
            lastChapterName: '第一章 开始',
            wordCount: 150000
          },
          {
            id: 2,
            bookName: '示例小说2',
            authorName: '作者B',
            categoryName: '都市',
            lastChapterName: '第三章 相遇',
            wordCount: 230000
          }
        ];
      } finally {
        state.loading = false;
      }
    };

    const bookDetail = (bookId) => {
      router.push({ path: `/book/${bookId}` });
    };

    const wordCountFormat = (wordCount) => {
      if (String(wordCount).length > 5) {
        return parseInt(wordCount / 10000) + "万";
      }
      if (String(wordCount).length > 4) {
        return parseInt(wordCount / 1000) + "千";
      }
      return wordCount;
    };

    return {
      ...toRefs(state),
      bookDetail,
      wordCountFormat,
    };
  },
};
</script>

<style>
.el-pagination {
  justify-content: center;
}
.el-pagination.is-background .el-pager li:not(.is-disabled).is-active {
  background-color: #f80 !important;
}
.el-pagination {
  --el-pagination-hover-color: #f80 !important;
}
</style>
