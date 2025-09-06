package com.iwe3.hzl.dao;

import com.iwe3.hzl.pojo.*;
import org.apache.ibatis.annotations.Select;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CategoryDao {

    @Select("select * from food")
    List<Food> getAllFood();

    @Select("select * from category")
    List<Category> getAllCategory();

    @Select("select * from food where fname like concat('%',#{keyWord},'%')")
    List<Food> getAllFoodByKeyWord(String keyWord);

    @Select("SELECT * FROM food WHERE fkind = '饮品'")
    List<Drink> findDrinks(); // 修改返回类型为List<Drink>

    @Select("SELECT * FROM food WHERE fkind = '小吃'")
    List<Dessert> findDessert();

    @Select("SELECT * FROM food WHERE fkind = '特色菜'")
    List<Special> findSpecial();
}
