package com.iwe3.hzl.dao;

import com.iwe3.hzl.pojo.Shop;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ShopDao {
    //获取所有广告
    @Select("select * from shop")
    List<Shop> getAllShop();

    @Select("select * from shop where id = #{id}")
    Shop getShopById(int id);

    @Update("update shop set stock = stock - 1 where id = #{id}")
    void updateStock(int id);
}
