<template>
	<div class="container">
    <span class="memes"></span>
    <input class="search" type="text" v-on:click="viewSearch=false, viewThemeSearch = true" v-on:keyup.esc="viewSearch=true" v-model="search" placeholder="Search..">

    <select class="search-by-theme" v-on:click="viewThemeSearch = false, viewSearch=true" @change="filteredthemeList($event)"  v-model="key">
      <option value="" disabled selected hidden>Search by Theme</option>
      <option v-for="theme in themes" v-bind:value="theme.value">
        {{ theme.text }}
      </option>
    </select>

    <br>
        <div class="list" v-if='!viewThemeSearch'>
          <span class = "list-item" v-for="item in documentThemeRank" v-on:click="listClick(item.text, item.tags, item.title)" > {{item.title}} <span class = "list-item-left" v-bind:class="rankColor(item.relevance)">{{item.relevance}}% Relevant </span> <br></span>
          <span class = "list-item" v-if="!documentThemeRank.length">No results.</span>
        </div>
        <div class="list" v-if='!viewSearch'>
            <span class = "list-item" v-for="item in filteredList" v-on:click="listClick(item.text, item.tags, item.title)" > {{item.title}}  <br></span>
            <span class = "list-item" v-if="!filteredList.length">No results.</span>
        </div>
        <div class="title">
            <h3>{{selectedTitle}}</h3>
            <br v-if='selectedTitle == ""'>
        </div>
        <div class = "tag-cloud">
            <h4>Tags:<span class="tags" v-for="tag in selectedTags" > {{tag}},  </span></h4>
        </div>

         <div class = "document">
          <page size="A4">
              <span v-for="line in paginatedData" >
                <span v-bind:class="highlightsentence(line.themes)"><span v-html="line.sentence"></span> </span>
              </span>
          </page>
        </div>
          <button :disabled="pageNumber == 0" @click="prevPage">
            Previous
          </button>
          <button :disabled="pageNumber == pageCount" @click="nextPage">
            Next
          </button>
        <div class = "themes">
            <H4>Themes:</H4>
            <button v-bind:class="{ 'selected-button': showThemeOne }" v-bind:disabled ="showButton(1)" v-on:click="showThemeOne=!showThemeOne, viewSearch=true, viewThemeSearch=true" >{{themes[0].text}}</button>
            <button v-bind:class="{ 'selected-button': showThemeTwo }" v-bind:disabled ="showButton(3)" v-on:click="showThemeTwo=!showThemeTwo, viewSearch=true, viewThemeSearch=true">{{themes[1].text}}</button>
            <button v-bind:class="{ 'selected-button': showThemeThree }" v-bind:disabled ="showButton(3)" v-on:click="showThemeThree=!showThemeThree, viewSearch=true, viewThemeSearch=true">{{themes[2].text}}</button>
            <button v-bind:class="{ 'selected-button': showThemeFour }" v-bind:disabled ="showButton(4)" v-on:click="showThemeFour=!showThemeFour, viewSearch=true, viewThemeSearch=true">{{themes[3].text}}</button>
            <button v-bind:class="{ 'selected-button': showThemeFive }" v-bind:disabled ="showButton(5)" v-on:click="showThemeFive=!showThemeFive, viewSearch=true, viewThemeSearch=true">{{themes[4].text}}</button>
        </div>
    </div>
</template>

<script>
import axios from 'axios'
import _ from 'lodash'
import settings from '../settings.json'

export default {
  data: function () {
    return {
      randomNumber: 0,
      search: '',
      viewSearch: true,
      viewThemeSearch: true,
      selectedTags: [],
      selectedText: [],
      selectedTitle: '',
      showThemeOne: false,
      showThemeTwo: false,
      showThemeThree: false,
      showThemeFour: false,
      showThemeFive: false,
      reports: [],
      pageNumber: 0,
      themes: [
        { text: 'Contact With Agencies', value: 1 },
        { text: 'Indicative Behaviour', value: 2 },
        { text: 'Indicative Circumstances', value: 3 },
        { text: 'Mental Health Issues', value: 4 },
        { text: 'Reflections', value: 5 }
      ],
      documentThemeRank: [],
      key: ''
    }
  },
  props: {
    size: {
      type: Number,
      required: false,
      default: 24
    }
  },
  methods: {
    getReportsFromBackend () {
      const path = settings.apiPath
      axios.get(path)
      .then(response => {
        this.reports = response.data
      })
      .catch(error => {
        console.log(error)
      })
    },
    filteredthemeList (event) {
      this.showThemeOne = false
      this.showThemeTwo = false
      this.showThemeThree = false
      this.showThemeFour = false
      this.showThemeFive = false
      this.viewSearch = true
      if (parseInt((event.target.value)) === 1) {
        this.showThemeOne = true
      }
      if (parseInt((event.target.value)) === 2) {
        this.showThemeTwo = true
      }
      if (parseInt((event.target.value)) === 3) {
        this.showThemeThree = true
      }
      if (parseInt((event.target.value)) === 4) {
        this.showThemeFour = true
      }
      if (parseInt((event.target.value)) === 5) {
        this.showThemeFive = true
      }
      this.documentThemeRank = []
      for (let report in this.reports) {
        let count = 0
        let totalCount = 0
        for (var sentence in this.reports[report].text) {
          for (var theme in this.reports[report].text[sentence].themes) {
            if (parseInt(this.reports[report].text[sentence].themes[theme]) === parseInt((event.target.value))) {
              count = count + 1
            }
          }
          totalCount = totalCount + 1
        }
        let themePercentage = count / totalCount * 100
        themePercentage = Math.round(themePercentage * 100.0) / 100.0
        this.documentThemeRank.push({ title: this.reports[report].title, text: this.reports[report].text, tags: this.reports[report].tags, relevance: themePercentage })
      }
      this.documentThemeRank = _.orderBy(this.documentThemeRank, 'relevance', 'desc')
      this.viewThemeSearch = false
    },
    listClick (text, tags, title) {
      this.selectedText = text
      this.selectedTags = tags
      this.selectedTitle = title
      this.viewSearch = true
      this.viewThemeSearch = true
    },
    showButton (value) {
      for (var i in this.selectedText) {
        for (var j in this.selectedText[i].themes) {
          if (value === this.selectedText[i].themes[j]) {
            return false
          }
        }
      }
      return true
    },
    highlightsentence (themes) {
      var result = []
      for (var theme in themes) {
        if (this.showThemeOne && themes[theme] === 1) {
          result.push('theme-one')
        }
        if (this.showThemeTwo && themes[theme] === 2) {
          result.push('theme-two')
        }
        if (this.showThemeThree && themes[theme] === 3) {
          result.push('theme-three')
        }
        if (this.showThemeFour && themes[theme] === 4) {
          result.push('theme-four')
        }
        if (this.showThemeFive && themes[theme] === 5) {
          result.push('theme-five')
        }
      }
      return result
    },
    rankColor (percent) {
      if (percent < 10) {
        return 'theme-five'
      } else if (percent < 20) {
        return 'theme-one'
      } else {
        return 'theme-two'
      }
    },
    nextPage () {
      this.viewSearch = true
      this.viewThemeSearch = true
      this.pageNumber++
    },
    prevPage () {
      this.viewSearch = true
      this.viewThemeSearch = true
      this.pageNumber--
    }
  },
  computed: {
    rows () {
      return this.items.length
    },
    filteredList () {
      return this.reports.filter(report => {
        return report.title.toLowerCase().includes(this.search.toLowerCase())
      })
    },
    pageCount () {
      let l = this.selectedText.length
      let s = this.size
      return Math.ceil(l / s)
    },
    paginatedData () {
      const start = this.pageNumber * this.size
      const end = start + this.size
      return this.selectedText.slice(start, end)
    }
  },
  created () {
    this.getReportsFromBackend()
  }
}
</script>

<style>
	html, body {
    margin: 5px;
    padding: 0;
	}
	.search {
		width: 77%;
		padding: 12px 20px;
		margin: 8px 0;
		box-sizing: border-box;
	}
  .search-by-theme{
    width:20%;
    padding: 12px 20px;
    margin: 8px 0;
    box-sizing: border-box;
  }
	.container{
		width:1045px;
		height:660px;
		border: 1px solid #000000;
		padding: 20px;
	}
	.list-item{
    display: none;
    background-color: #f1f1f1;
    color: #000000;
    padding: 12px 16px;
    text-decoration: none;
    width: 100%;
    display: block;
	}
	.tags{
		width: 10px;
	}
	.list-item:hover{
		background-color: #dddddd;
	}
  .list-item-left{
    background-color: #dddddd;
    float:right;

  }
	.list{
		box-sizing: border-box;
		position:fixed;
    top:80px;
    left:30px;
		width: 988px;
    display: inline-block;
    box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
	}
	.document{
		border: 1px solid gray;
		padding: 8px;
		text-align: justify;
		letter-spacing: 3px;
		height: 300px;
		height: 300px;
		overflow: scroll;
		background: rgb(204,204,204);
		width: 1000px;
	}


	.theme-one{
		background-color:#F4D03F;
    	background-image: linear-gradient(to right, #F4D03F 0%, #F4D03F 100%);
	}
	.theme-two{
		background-color:#58D68D;
    	background-image: linear-gradient(to right, #58D68D 0%, #58D68D 100%);
	}
	.theme-three{
		background-color:#D35400;
    	background-image: linear-gradient(to right, #D35400 0%, #D35400 100%);
	}
	.theme-four{
		background-color:#8E44AD;
    	background-image: linear-gradient(to right, #8E44AD 0%, #8E44AD 100%);
	}
	.theme-five{
		background-color:#C0392B;
   		background-image: linear-gradient(to right, #C0392B 0%, #C0392B 100%);
	}
	button {
		background-color: #00b9b9;
    border: none;
    color: #FFFFFF;
    padding: 15px 30px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
    font-size: 16px;
    margin-top: 10px;
	}
	button:disabled, button[disabled] {
		background-color: #f1f1f1;
    border: none;
    color: #FFFFFF;
    padding: 15px 30px;
    text-align: center;
    text-decoration: none;
    display: inline-block;
		font-size: 16px;
	}
	.selected-button{
		background-color: #005c5c;
	}
  .word-like-body {
    background: rgb(204,204,204);
    padding :50px;
  }
  page {
    background: white;
    display: block;
    margin: 0 auto;
    margin-bottom: 0.5cm;
    box-shadow: 0 0 0.5cm rgba(0,0,0,0.5);
  }
  page[size="A4"] {
    padding:50px;
    width: 21cm;
    height: 29.7cm;
  }
  page[size="A4"][layout="landscape"] {
    width: 29.7cm;
    height: 21cm;
  }
  @media print {
    body, page {
      margin: 0;
      box-shadow: 0 0 0cm;
    }
    /* The container must be positioned relative: */
    .custom-select {
      position: relative;
      font-family: Arial;
    }

    .custom-select select {
      display: none; /*hide original SELECT element: */
    }

    .select-selected {
      background-color: DodgerBlue;
    }

    /* Style the arrow inside the select element: */
    .select-selected:after {
      position: absolute;
      content: "";
      top: 14px;
      right: 10px;
      width: 0;
      height: 0;
      border: 6px solid transparent;
      border-color: #fff transparent transparent transparent;
    }

    /* Point the arrow upwards when the select box is open (active): */
    .select-selected.select-arrow-active:after {
      border-color: transparent transparent #fff transparent;
      top: 7px;
    }

    /* style the items (options), including the selected item: */
    .select-items div,.select-selected {
      color: #ffffff;
      padding: 8px 16px;
      border: 1px solid transparent;
      border-color: transparent transparent rgba(0, 0, 0, 0.1) transparent;
      cursor: pointer;
    }

    /* Style items (options): */
    .select-items {
      position: absolute;
      background-color: DodgerBlue;
      top: 100%;
      left: 0;
      right: 0;
      z-index: 99;
    }

    /* Hide the items when the select box is closed: */
    .select-hide {
      display: none;
    }

    .select-items div:hover, .same-as-selected {
      background-color: rgba(0, 0, 0, 0.1);
    }
  }

</style>
